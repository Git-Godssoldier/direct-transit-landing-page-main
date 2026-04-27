/**
 * MediRoutes API Client
 * Server-side only - never expose credentials to the browser
 */

const MEDIROUTES_BASE_URL = process.env.MEDIROUTES_API_URL || 'https://api-test.mediroutes.com'
const MEDIROUTES_CLIENT_ID = process.env.MEDIROUTES_CLIENT_ID
const MEDIROUTES_CLIENT_SECRET = process.env.MEDIROUTES_CLIENT_SECRET

// Cache for JWT token (server-side memory cache)
let cachedToken: { token: string; expiresAt: number } | null = null

// Cache for API key and funding source (from /access endpoint)
let cachedAccess: { apiKey: string; fundingSourceId: string; expiresAt: number } | null = null

export type MediRoutesSpaceType = 'AMB' | 'WCH' | 'STR' | 'BLS'
export type MediRoutesTripType = 'Appointment' | 'Return' | 'Willcall'

export interface MediRoutesTrip {
  tripId?: string
  spaceType: MediRoutesSpaceType
  tripType: MediRoutesTripType
  pickupAddress: {
    street: string
    city: string
    state: string
    zip: string
    latitude: number
    longitude: number
    locationName?: string
  }
  dropoffAddress: {
    street: string
    city: string
    state: string
    zip: string
    latitude: number
    longitude: number
    locationName?: string
  }
  pickupDateTime: string // ISO format
  returnDateTime?: string
  rider: {
    firstName: string
    lastName: string
    phone: string
    email?: string
    dateOfBirth?: string
  }
  specialNeeds?: {
    wheelchairRequired?: boolean
    mobilityAid?: string
    attendantRequired?: boolean
    oxygenRequired?: boolean
    instructions?: string
  }
}

export interface MediRoutesTripResponse {
  tripId: string
  riderId?: string
  status: string
  trackingUrl?: string
}

export interface MediRoutesTripStatus {
  tripId: string
  status: 'scheduled' | 'dispatched' | 'in_progress' | 'completed' | 'cancelled'
  driverName?: string
  vehicleInfo?: string
  eta?: string
}

/**
 * Get JWT token from MediRoutes
 * Token endpoint is limited to 10 req/min, so we cache for ~23 hours
 */
async function getAuthToken(): Promise<string> {
  // Check cache first
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.token
  }

  if (!MEDIROUTES_CLIENT_ID || !MEDIROUTES_CLIENT_SECRET) {
    throw new Error('MediRoutes credentials not configured')
  }

  const response = await fetch(`${MEDIROUTES_BASE_URL}/api/v1/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: MEDIROUTES_CLIENT_ID,
      client_secret: MEDIROUTES_CLIENT_SECRET,
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Failed to get MediRoutes token: ${error}`)
  }

  const data = await response.json()
  
  // Cache token for 23 hours (tokens typically valid for 24h)
  cachedToken = {
    token: data.access_token,
    expiresAt: Date.now() + (23 * 60 * 60 * 1000),
  }

  return cachedToken.token
}

/**
 * Get API Key and Funding Source ID from /access endpoint
 */
async function getAccessCredentials(): Promise<{ apiKey: string; fundingSourceId: string }> {
  // Check cache first
  if (cachedAccess && Date.now() < cachedAccess.expiresAt) {
    return { apiKey: cachedAccess.apiKey, fundingSourceId: cachedAccess.fundingSourceId }
  }

  const token = await getAuthToken()

  const response = await fetch(`${MEDIROUTES_BASE_URL}/api/v1/access`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Failed to get MediRoutes access: ${error}`)
  }

  const data = await response.json()
  
  // Get the first provider's API key and first funding source
  // In production, you might want to configure which provider/funding source to use
  const provider = data.providers?.[0]
  if (!provider) {
    throw new Error('No MediRoutes provider found')
  }

  const fundingSource = provider.fundingSources?.[0]
  if (!fundingSource) {
    throw new Error('No MediRoutes funding source found')
  }

  // Cache for 1 hour
  cachedAccess = {
    apiKey: provider.apiKey,
    fundingSourceId: fundingSource.fundingSourceId,
    expiresAt: Date.now() + (60 * 60 * 1000),
  }

  return { apiKey: cachedAccess.apiKey, fundingSourceId: cachedAccess.fundingSourceId }
}

/** Format datetime for MediRoutes API: "2020-06-11 14:48:49.403" */
function formatMediRoutesDateTime(isoDate: string): string {
  const d = new Date(isoDate)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}.000`
}

/** For Will Call trips, pickup_time must be 11:59PM per MediRoutes docs */
function getWillCallTime(date: string): string {
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} 23:59:00.000`
}

/**
 * Create a trip in MediRoutes using Funding Source ID
 */
export async function createTrip(trip: MediRoutesTrip): Promise<MediRoutesTripResponse> {
  const token = await getAuthToken()
  const { apiKey, fundingSourceId } = await getAccessCredentials()

  const isWillCall = trip.tripType === 'Willcall'
  const pickupTime = isWillCall
    ? getWillCallTime(trip.pickupDateTime)
    : formatMediRoutesDateTime(trip.pickupDateTime)

  // Build the request body per MediRoutes API spec (event_location, latitude/longitude required)
  const requestBody = {
    fundingSourceId,
    trip_id: trip.tripId ?? `DT-${Date.now()}`,
    space_type: trip.spaceType,
    trip_type: trip.tripType,
    pickup: {
      event_name: `${trip.rider.lastName}, ${trip.rider.firstName} - Pickup`,
      event_location: {
        address1: trip.pickupAddress.street,
        city: trip.pickupAddress.city,
        state: trip.pickupAddress.state,
        zip: trip.pickupAddress.zip,
        latitude: trip.pickupAddress.latitude,
        longitude: trip.pickupAddress.longitude,
        location_name: trip.pickupAddress.locationName ?? '',
      },
      pickup_time: pickupTime,
      phone_number: trip.rider.phone,
    },
    dropoff: {
      event_name: `${trip.rider.lastName}, ${trip.rider.firstName} - Dropoff`,
      event_location: {
        address1: trip.dropoffAddress.street,
        city: trip.dropoffAddress.city,
        state: trip.dropoffAddress.state,
        zip: trip.dropoffAddress.zip,
        latitude: trip.dropoffAddress.latitude,
        longitude: trip.dropoffAddress.longitude,
        location_name: trip.dropoffAddress.locationName ?? '',
      },
      ...(isWillCall ? {} : { appt_time: formatMediRoutesDateTime(trip.pickupDateTime) }),
      phone_number: trip.rider.phone,
    },
    rider: {
      first_name: trip.rider.firstName,
      last_name: trip.rider.lastName,
      phone: trip.rider.phone,
      email: trip.rider.email,
      date_of_birth: trip.rider.dateOfBirth,
    },
    wheelchairRequired: trip.specialNeeds?.wheelchairRequired ?? false,
    mobilityAid: trip.specialNeeds?.mobilityAid,
    attendantRequired: trip.specialNeeds?.attendantRequired ?? false,
    oxygenRequired: trip.specialNeeds?.oxygenRequired ?? false,
    specialInstructions: trip.specialNeeds?.instructions,
  }

  const response = await fetch(`${MEDIROUTES_BASE_URL}/api/v1/singletrip/withFsid?apiKey=${apiKey}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody),
  })

  if (!response.ok) {
    const error = await response.text()
    
    // Parse MediRoutes error for user-friendly message
    try {
      const errorData = JSON.parse(error)
      throw new Error(errorData.message || errorData.error || 'Failed to create trip')
    } catch {
      throw new Error(`Failed to create trip: ${error}`)
    }
  }

  const data = await response.json()
  
  return {
    tripId: data.tripId || data.id,
    riderId: data.riderId,
    status: data.status || 'scheduled',
    trackingUrl: data.trackingUrl,
  }
}

/**
 * Get trip status from MediRoutes
 */
export async function getTripStatus(tripId: string): Promise<MediRoutesTripStatus> {
  const token = await getAuthToken()
  const { apiKey } = await getAccessCredentials()

  const response = await fetch(
    `${MEDIROUTES_BASE_URL}/api/v1/tripstatus/${tripId}?apiKey=${apiKey}`,
    {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    }
  )

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Failed to get trip status: ${error}`)
  }

  const data = await response.json()
  
  return {
    tripId: data.tripId,
    status: data.status,
    driverName: data.driverName,
    vehicleInfo: data.vehicleInfo,
    eta: data.eta,
  }
}

/**
 * Get "Where's My Ride" tracking URL, this we can use to provide clients with real-time tracking. 
 */
export async function getTrackingUrl(tripId: string): Promise<string> {
  const token = await getAuthToken()
  const { apiKey } = await getAccessCredentials()

  const response = await fetch(
    `${MEDIROUTES_BASE_URL}/api/v1/wheresmyride/${tripId}?apiKey=${apiKey}`,
    {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    }
  )

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Failed to get tracking URL: ${error}`)
  }

  const data = await response.json()
  return data.url || data.trackingUrl
}

/**
 * Check if MediRoutes is configured
 */
export function isMediRoutesConfigured(): boolean {
  return !!(MEDIROUTES_CLIENT_ID && MEDIROUTES_CLIENT_SECRET)
}
