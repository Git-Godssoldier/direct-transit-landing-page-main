// Mapbox configuration and types

export const MAPBOX_ACCESS_TOKEN = (process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN ?? "").trim()

// Chicago area configuration
export const CHICAGO_CENTER = {
  lng: -87.6298,
  lat: 41.8781,
}

export const CHICAGO_BBOX: [number, number, number, number] = [
  -88.5, // west
  41.4,  // south
  -87.2, // east
  42.2,  // north
]

// Default map style
export const MAP_STYLE = "mapbox://styles/mapbox/streets-v12"

// Coordinate types
export interface Coordinates {
  lng: number
  lat: number
}

export interface LocationData {
  coordinates: Coordinates
  address: string
  placeName?: string
}

// Parsed address components from Mapbox geocoding result
export interface ParsedAddress {
  street: string
  city: string
  zip: string
  isValid: boolean
}

/**
 * Parse Mapbox address string into components
 * Mapbox typically returns: "Street, City, State ZIP, Country"
 * 
 * @param address - Full address string from Mapbox
 * @returns Parsed address components with validity flag
 */
export function parseMapboxAddress(address: string): ParsedAddress {
  if (!address) {
    return { street: "", city: "", zip: "", isValid: false }
  }

  const parts = address.split(", ")
  
  // Look for 5-digit ZIP code anywhere in the address (with optional +4)
  const zipMatch = address.match(/\b\d{5}(?:-\d{4})?\b/)
  
  // City is typically the second part, but validate it exists
  const street = parts[0] || ""
  const city = parts[1] || ""
  const zip = zipMatch?.[0] || ""
  
  const isValid = Boolean(street && city && zip)
  
  if (!isValid && process.env.NODE_ENV === "development") {
    console.warn("[parseMapboxAddress] Failed to parse address components:", {
      address,
      parsed: { street, city, zip }
    })
  }

  return { street, city, zip, isValid }
}

// Convert meters to miles
export function metersToMiles(meters: number): number {
  return meters / 1609.34
}

// Convert seconds to minutes
export function secondsToMinutes(seconds: number): number {
  return Math.round(seconds / 60)
}

// Format duration for display
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins > 0 ? `${hours} hr ${mins} min` : `${hours} hr`
}

// Format distance for display
export function formatDistance(miles: number): string {
  return `${miles.toFixed(1)} mi`
}

/**
 * Geocode an address string to coordinates using Mapbox Geocoding API
 * 
 * @param address - Full address string to geocode
 * @returns LocationData with coordinates and address, or null if not found
 */
export async function geocodeAddress(address: string): Promise<LocationData | null> {
  if (!address || !MAPBOX_ACCESS_TOKEN) {
    return null
  }

  try {
    const url = new URL(`https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json`)
    url.searchParams.set("access_token", MAPBOX_ACCESS_TOKEN)
    url.searchParams.set("country", "US")
    url.searchParams.set("bbox", CHICAGO_BBOX.join(","))
    url.searchParams.set("limit", "1")

    const response = await fetch(url.toString())
    
    if (!response.ok) {
      console.error("[geocodeAddress] API error:", response.status)
      return null
    }

    const data = await response.json()
    
    if (!data.features || data.features.length === 0) {
      console.warn("[geocodeAddress] No results found for:", address)
      return null
    }

    const feature = data.features[0]
    const [lng, lat] = feature.geometry.coordinates
    
    return {
      coordinates: { lng, lat },
      address: feature.place_name || address,
      placeName: feature.text,
    }
  } catch (error) {
    console.error("[geocodeAddress] Failed to geocode:", error)
    return null
  }
}
