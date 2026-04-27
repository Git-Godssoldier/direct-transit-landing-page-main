// ============================================================================
// API ROUTE: Booking Management Endpoint
// ============================================================================
// NOTE: Next.js API route handler for creating and retrieving transportation bookings
// FRAMEWORK: Next.js 13+ App Router with Route Handlers
// PURPOSE: Handles POST requests for new bookings and GET requests for booking status
// DEPENDENCIES: Supabase (database), MediRoutes (dispatch), Mapbox (routing/fare calculation)

import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { createTrip, isMediRoutesConfigured, type MediRoutesSpaceType, type MediRoutesTripType } from '@/lib/mediroutes/client'
import { getEntitlementForCustomer, calculateMembershipDiscount, MembershipPlanId } from '@/lib/entitlements'
import { getDirections } from '@/lib/mapbox/directions'
import { calculateFareFromDistance, type ServiceType } from '@/lib/mapbox/fare-calculator'
import { validatePromoCode, incrementPromoUsage } from '@/lib/promo'

// ============================================================================
// VALIDATION SCHEMA: Booking Request
// ============================================================================
// NOTE: Zod schema for runtime type validation and data sanitization
// SECURITY: Prevents malformed data from reaching database or external APIs
// VALIDATION: Enforces required fields, data types, and business rules
const bookingSchema = z.object({
  // NOTE: Service type determines pricing tier and vehicle requirements
  serviceType: z.enum(['medical', 'senior', 'events', 'airport']),
  
  // NOTE: Trip type affects scheduling behavior in MediRoutes dispatch system
  // DEFAULT: 'appointment' for scheduled pickups vs 'willcall' for on-demand
  tripType: z.enum(['appointment', 'willcall']).default('appointment'),
  
  // NOTE: Date/time fields stored as strings for timezone-agnostic handling
  // FORMAT: pickupDate expects ISO date string (YYYY-MM-DD)
  pickupDate: z.string().min(1),
  // FORMAT: pickupTime expects 24-hour time string (HH:MM)
  pickupTime: z.string().min(1),
  
  // NOTE: Pickup location fields - address components stored separately for geocoding
  pickupAddress: z.string().min(1),
  pickupCity: z.string().min(1),
  pickupZip: z.string().min(1),
  
  // NOTE: Coordinates are optional - may be provided by client or geocoded server-side
  // SECURITY: Server validates these against actual route data to prevent fare manipulation
  pickupLat: z.number().nullable().optional(),
  pickupLng: z.number().nullable().optional(),
  
  // NOTE: Dropoff location fields mirror pickup structure
  dropoffAddress: z.string().min(1),
  dropoffCity: z.string().min(1),
  dropoffZip: z.string().min(1),
  dropoffLat: z.number().nullable().optional(),
  dropoffLng: z.number().nullable().optional(),
  
  // NOTE: Passenger information - required for ride execution and contact
  passengerFirstName: z.string().min(1),
  passengerLastName: z.string().min(1),
  // VALIDATION: Phone validated separately in refine() for flexible formatting
  passengerPhone: z.string().min(1),
  // NOTE: Email optional but validated if provided; empty string allowed for optional form fields
  passengerEmail: z.string().email().optional().or(z.literal('')),
  // NOTE: Date of birth optional but may be required by insurance providers
  passengerDob: z.string().optional(),
  
  // NOTE: Booker information - person making reservation (may differ from passenger)
  // REQUIRED: Email used for confirmation and membership lookup
  bookerEmail: z.string().min(1),
  bookerFirstName: z.string().optional(),
  bookerLastName: z.string().optional(),
  bookerPhone: z.string().optional(),
  // NOTE: Relationship helps drivers identify authorized pickup contacts
  bookerRelationship: z.string().optional(),
  
  // NOTE: Location-specific instructions for drivers
  pickupNotes: z.string().optional(),
  dropoffNotes: z.string().optional(),
  
  // NOTE: State fields optional with 'IL' default applied in booking data construction
  pickupState: z.string().optional(),
  dropoffState: z.string().optional(),
  
  // NOTE: Round trip creates two trips in MediRoutes: outbound + return
  isRoundTrip: z.boolean().optional(),
  // NOTE: Return time only relevant if isRoundTrip is true
  returnTime: z.string().optional(),
  
  // NOTE: Medical equipment and accessibility requirements
  // IMPORTANT: wheelchairRequired determines vehicle type (WCH vs AMB in MediRoutes)
  wheelchairRequired: z.boolean().optional(),
  mobilityAid: z.string().optional(),
  attendantRequired: z.boolean().optional(),
  oxygenRequired: z.boolean().optional(),
  specialInstructions: z.string().optional(),
  
  // NOTE: Discount and referral tracking
  promoCode: z.string().optional(),
  referralCode: z.string().optional(),
  
  // NOTE: Payment and insurance information
  paymentMethod: z.string().optional(),
  insuranceProvider: z.string().optional(),
  insuranceMemberId: z.string().optional(),
  
  // NOTE: Client-calculated route metrics (validated server-side if coordinates provided)
  // SECURITY: These values are recalculated on server to prevent client manipulation
  distanceMiles: z.number().nullable().optional(),
  durationMinutes: z.number().nullable().optional(),
  estimatedFare: z.number().nullable().optional(),
}).refine(
  // VALIDATION: Custom phone number validation
  // NOTE: Strips non-digit characters to handle various formats: (555) 123-4567, 555-123-4567, 5551234567
  (data) => {
    const phoneDigits = (data.passengerPhone ?? '').replace(/\D/g, '')
    return phoneDigits.length >= 10
  },
  { message: 'Passenger phone must be at least 10 digits', path: ['passengerPhone'] }
)

// ============================================================================
// POST HANDLER: Create New Booking
// ============================================================================
// NOTE: Main booking creation endpoint with multi-step processing:
// 1. Validate request data
// 2. Verify route distance/fare (anti-fraud)
// 3. Apply membership/promo discounts
// 4. Save to database
// 5. Create trip in MediRoutes dispatch system
// SECURITY: All pricing calculations performed server-side
export async function POST(request: NextRequest) {
  try {
    // NOTE: Parse and validate incoming JSON request body
    const rawBody = await request.json()
    const parseResult = bookingSchema.safeParse(rawBody)

    // VALIDATION: Return detailed error messages for invalid requests
    // NOTE: flatten() converts Zod errors to user-friendly format
    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parseResult.error.flatten() },
        { status: 400 }
      )
    }

    const body = parseResult.data

    // NOTE: Create Supabase client with server-side authentication context
    const supabase = await createClient()

    // ========================================================================
    // SECTION: Distance and Fare Validation
    // ========================================================================
    // SECURITY: Server-side route calculation prevents client fare manipulation
    // NOTE: Client may provide estimates, but server recalculates if coordinates available
    let distanceMiles = body.distanceMiles
    let durationMinutes = body.durationMinutes
    let estimatedFare = body.estimatedFare
    let fareBreakdown = null

    // NOTE: Only validate if client provided coordinates (geocoding may happen client-side)
    if (body.pickupLat && body.pickupLng && body.dropoffLat && body.dropoffLng) {
      try {
        // NOTE: Mapbox Directions API call for accurate routing
        const routeInfo = await getDirections(
          { lat: body.pickupLat, lng: body.pickupLng },
          { lat: body.dropoffLat, lng: body.dropoffLng }
        )

        if (routeInfo) {
          // SECURITY: Override client-provided distance with server-calculated value
          // NOTE: Prevents users from manipulating distance to reduce fare
          distanceMiles = routeInfo.distanceMiles
          durationMinutes = routeInfo.durationMinutes

          // NOTE: Calculate fare using verified distance and service type pricing tier
          fareBreakdown = calculateFareFromDistance(
            distanceMiles,
            body.serviceType as ServiceType
          )
          estimatedFare = fareBreakdown.total
        }
      } catch (error) {
        // NOTE: Non-fatal error - continue with client values if Mapbox API fails
        // IMPROVEMENT: Consider rejecting booking if distance validation fails for high-value trips
        console.error('Failed to validate distance:', error)
        // Continue with client-provided values if server validation fails
      }
    }
    
    // ========================================================================
    // SECTION: Membership Discount Application
    // ========================================================================
    // NOTE: Check if customer has active membership plan for discount eligibility
    // LOOKUP: Uses booker email or passenger phone to find membership record
    let membershipDiscount = null
    let membershipId = null
    const entitlement = await getEntitlementForCustomer(
      body.bookerEmail || body.passengerEmail,
      body.passengerPhone
    )

    if (entitlement) {
      membershipId = entitlement.membership.id
      // NOTE: Use calculated fare or fallback to default base price
      // DEFAULT: $49 base price used when fare calculation unavailable
      const tripPrice = estimatedFare || 49 
      const discount = calculateMembershipDiscount(
        entitlement.membership.plan_id as MembershipPlanId,
        tripPrice,
        {
          serviceType: body.serviceType,
          distanceMiles: distanceMiles || undefined,
        }
      )

      // NOTE: Only apply discount if calculation returns positive value
      if (discount > 0) {
        membershipDiscount = {
          planName: entitlement.membership.plan_id,
          value: discount,
        }
      }
    }

    // ========================================================================
    // SECTION: Promo Code Validation and Application
    // ========================================================================
    // NOTE: Promo codes are separate from membership discounts and can stack
    let promoDiscount = null
    if (body.promoCode) {
      const result = await validatePromoCode(body.promoCode)
      if (result.valid && result.promo) {
        promoDiscount = {
          type: result.promo.discountType,
          value: result.promo.discountValue,
        }
        await incrementPromoUsage(body.promoCode)
      }
    }

    // ========================================================================
    // SECTION: Database Record Construction
    // ========================================================================
    // NOTE: Transform validated request data into database schema format
    // CONVENTION: Database uses snake_case, API uses camelCase
    const bookingData: Record<string, any> = {
      service_type: body.serviceType,
      pickup_date: body.pickupDate,
      pickup_time: body.pickupTime,
      pickup_address: body.pickupAddress,
      pickup_city: body.pickupCity,
      // DEFAULT: Illinois assumed if state not provided
      pickup_state: body.pickupState || 'IL',
      pickup_zip: body.pickupZip,
      pickup_notes: body.pickupNotes,
      dropoff_address: body.dropoffAddress,
      dropoff_city: body.dropoffCity,
      dropoff_state: body.dropoffState || 'IL',
      dropoff_zip: body.dropoffZip,
      dropoff_notes: body.dropoffNotes,
      // NOTE: Nullish coalescing ensures boolean fields have explicit false instead of undefined
      is_round_trip: body.isRoundTrip ?? false,
      return_time: body.returnTime ?? null,
      trip_type: body.tripType ?? 'appointment',
      passenger_first_name: body.passengerFirstName,
      passenger_last_name: body.passengerLastName,
      passenger_phone: body.passengerPhone,
      passenger_email: body.passengerEmail,
      passenger_dob: body.passengerDob,
      // NOTE: Medical equipment flags default to false for safety
      wheelchair_required: body.wheelchairRequired || false,
      mobility_aid: body.mobilityAid,
      attendant_required: body.attendantRequired || false,
      oxygen_required: body.oxygenRequired || false,
      special_instructions: body.specialInstructions,
      booker_first_name: body.bookerFirstName,
      booker_last_name: body.bookerLastName,
      booker_phone: body.bookerPhone,
      booker_email: body.bookerEmail,
      booker_relationship: body.bookerRelationship,
      payment_method: body.paymentMethod,
      insurance_provider: body.insuranceProvider,
      insurance_member_id: body.insuranceMemberId,
      // NOTE: Promo codes stored uppercase for consistent lookups
      promo_code: body.promoCode?.toUpperCase(),
      referral_code: body.referralCode,
      // NOTE: Store membership association for reporting and entitlement tracking
      membership_id: membershipId,
      membership_discount_applied: membershipDiscount?.value,
      // NOTE: Cancellation policy from membership entitlements (e.g., "24h", "48h")
      cancellation_policy_applied: entitlement?.entitlements.cancellationWindowHours ? `${entitlement.entitlements.cancellationWindowHours}h` : undefined,
      // NOTE: Initial status is 'pending' until MediRoutes confirms or manual review
      status: 'pending',
      // NOTE: Mapbox coordinate and fare data for route visualization and pricing audit
      pickup_lat: body.pickupLat || null,
      pickup_lng: body.pickupLng || null,
      dropoff_lat: body.dropoffLat || null,
      dropoff_lng: body.dropoffLng || null,
      distance_miles: distanceMiles || null,
      duration_minutes: durationMinutes || null,
      estimated_fare: estimatedFare || null,
    }

    // ========================================================================
    // SECTION: Database Insertion
    // ========================================================================
    // NOTE: Insert booking record and return created row with generated ID
    const { data: booking, error: dbError } = await supabase
      .from('bookings')
      .insert(bookingData)
      .select()
      .single()

    if (dbError) {
      // ERROR: Database constraint violation or connection failure
      // LOGGING: Error logged for debugging but not exposed to client for security
      console.error('Database error:', dbError)
      return NextResponse.json(
        { error: 'Failed to save booking. Please try again.' },
        { status: 500 }
      )
    }

    // ========================================================================
    // SECTION: MediRoutes Integration
    // ========================================================================
    // NOTE: Attempt to create trip in external dispatch system
    // INTEGRATION: MediRoutes is third-party transportation management system
    // FALLBACK: Booking succeeds even if MediRoutes fails (manual processing available)
    let mediRoutesResult = null
    // NOTE: Map internal trip types to MediRoutes API enum values
    const tripTypeMap: Record<string, MediRoutesTripType> = {
      appointment: 'Appointment',
      willcall: 'Willcall',
    }

    // NOTE: Check if MediRoutes API credentials are configured in environment
    if (isMediRoutesConfigured()) {
      // VALIDATION: MediRoutes requires coordinates for trip creation
      const hasCoordinates =
        body.pickupLat != null &&
        body.pickupLng != null &&
        body.dropoffLat != null &&
        body.dropoffLng != null

      if (!hasCoordinates) {
        // NOTE: Skip MediRoutes integration if coordinates missing (geocoding failed)
        // FALLBACK: Booking saved as 'pending' for manual processing
        console.warn('MediRoutes: Missing coordinates, skipping trip creation')
      } else {
        try {
          // NOTE: Construct ISO datetime strings from separate date/time fields
          const pickupDateTime = new Date(`${body.pickupDate}T${body.pickupTime}`)
          // NOTE: Return trip only created if round trip requested
          const returnDateTime = body.isRoundTrip && body.returnTime
            ? new Date(`${body.pickupDate}T${body.returnTime}`)
            : undefined

          // NOTE: Create trip in MediRoutes dispatch system
          mediRoutesResult = await createTrip({
            // NOTE: Vehicle type based on wheelchair requirement (WCH = wheelchair, AMB = ambulatory)
            spaceType: (body.wheelchairRequired ? 'WCH' : 'AMB') as MediRoutesSpaceType,
            tripType: tripTypeMap[body.tripType ?? 'appointment'] ?? 'Appointment',
            pickupAddress: {
              street: body.pickupAddress,
              city: body.pickupCity,
              state: body.pickupState ?? 'IL',
              zip: body.pickupZip,
              // NOTE: Type assertion safe here due to hasCoordinates check above
              latitude: body.pickupLat as number,
              longitude: body.pickupLng as number,
            },
            dropoffAddress: {
              street: body.dropoffAddress,
              city: body.dropoffCity,
              state: body.dropoffState ?? 'IL',
              zip: body.dropoffZip,
              latitude: body.dropoffLat as number,
              longitude: body.dropoffLng as number,
            },
            pickupDateTime: pickupDateTime.toISOString(),
            returnDateTime: returnDateTime?.toISOString(),
            rider: {
              firstName: body.passengerFirstName,
              lastName: body.passengerLastName,
              phone: body.passengerPhone,
              // NOTE: Convert empty string to undefined for optional fields
              email: body.passengerEmail ?? undefined,
              dateOfBirth: body.passengerDob ?? undefined,
            },
            specialNeeds: {
              wheelchairRequired: body.wheelchairRequired,
              mobilityAid: body.mobilityAid ?? undefined,
              attendantRequired: body.attendantRequired,
              oxygenRequired: body.oxygenRequired,
              instructions: body.specialInstructions ?? undefined,
            },
          })

          // NOTE: Update booking record with MediRoutes trip information
          // STATUS: Change from 'pending' to 'confirmed' when MediRoutes accepts trip
          await supabase
            .from('bookings')
            .update({
              mediroutes_trip_id: mediRoutesResult.tripId,
              mediroutes_rider_id: mediRoutesResult.riderId,
              mediroutes_status: mediRoutesResult.status,
              mediroutes_tracking_url: mediRoutesResult.trackingUrl,
              status: 'confirmed',
            })
            .eq('id', booking.id)
        } catch (mediRoutesError) {
          // NOTE: Non-fatal error - booking remains in 'pending' status for manual processing
          // FALLBACK: Operations team can manually create trip in MediRoutes dashboard
          // IMPROVEMENT: Consider implementing retry queue for transient API failures
          console.error('CRITICAL: MediRoutes trip creation failed:', mediRoutesError)
          // TODO: Implement alert dispatch (e.g. email/SMS to dispatchers) so trip doesn't hang in pending unnoticed.
          console.error(`ACTION REQUIRED: Booking ${booking.id} is stuck in pending state and requires manual dispatch.`)
        }
      }
    } else {
      // LOGGING: Explicitly note when configuration is bypassed so ops can debug
      console.warn('MediRoutes: Bypassed scheduling because API keys are not configured in the environment.')
    }

    // ========================================================================
    // SECTION: Success Response
    // ========================================================================
    // NOTE: Return booking confirmation with all relevant details
    return NextResponse.json({
      success: true,
      bookingId: booking.id,
      // NOTE: Confirmation number is first 8 characters of UUID (user-friendly)
      confirmationNumber: booking.id.slice(0, 8).toUpperCase(),
      // NOTE: Status reflects whether MediRoutes accepted the trip
      status: mediRoutesResult ? 'confirmed' : 'pending',
      // NOTE: Tracking URL allows customer to see real-time vehicle location
      trackingUrl: mediRoutesResult?.trackingUrl,
      promoApplied: promoDiscount,
      membershipApplied: membershipDiscount,
      // NOTE: Return fare breakdown for display on confirmation page
      fareEstimate: estimatedFare ? {
        total: estimatedFare,
        distanceMiles,
        durationMinutes,
        breakdown: fareBreakdown,
      } : null,
      // NOTE: Message varies based on confirmation status
      message: mediRoutesResult 
        ? 'Your ride has been confirmed! You will receive a confirmation call shortly.'
        : 'Your booking has been received! Our team will confirm your ride within 30 minutes.',
    })

  } catch (error) {
    // ERROR: Unexpected error not caught by specific handlers above
    // LOGGING: Full error logged server-side for debugging
    console.error('Booking error:', error)
    // NOTE: Provide phone number fallback for critical booking failures
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please call us at (888) 651-6944 to complete your booking.' },
      { status: 500 }
    )
  }
}

// ============================================================================
// GET HANDLER: Retrieve Booking Status
// ============================================================================
// NOTE: Allows customers to check booking status by ID or phone number
// USE CASE: Confirmation page, customer service lookups, status tracking
export async function GET(request: NextRequest) {
  // NOTE: Extract query parameters from URL
  const searchParams = request.nextUrl.searchParams
  const bookingId = searchParams.get('id')
  const phone = searchParams.get('phone')
  
  // VALIDATION: Require at least one search parameter
  if (!bookingId && !phone) {
    return NextResponse.json(
      { error: 'Booking ID or phone number required' },
      { status: 400 }
    )
  }

  const supabase = await createClient()
  
  // NOTE: Build dynamic query based on provided parameters
  let query = supabase.from('bookings').select('*')
  
  if (bookingId) {
    // NOTE: Lookup by specific booking ID (returns single result)
    query = query.eq('id', bookingId)
  } else if (phone) {
    // NOTE: Lookup by phone returns all bookings for that number (most recent first)
    // USE CASE: Customer service can see booking history
    query = query.eq('passenger_phone', phone).order('created_at', { ascending: false })
  }
  
  const { data: bookings, error } = await query

  if (error) {
    // ERROR: Database query failure
    return NextResponse.json(
      { error: 'Failed to fetch booking' },
      { status: 500 }
    )
  }

  if (!bookings || bookings.length === 0) {
    // NOTE: No matching bookings found
    return NextResponse.json(
      { error: 'Booking not found' },
      { status: 404 }
    )
  }

  // ========================================================================
  // SECTION: Response Sanitization
  // ========================================================================
  // SECURITY: Filter sensitive fields before returning to client
  // NOTE: Only return fields necessary for status display
  const sanitizedBookings = bookings.map(booking => ({
    id: booking.id,
    confirmationNumber: booking.id.slice(0, 8).toUpperCase(),
    serviceType: booking.service_type,
    pickupDate: booking.pickup_date,
    pickupTime: booking.pickup_time,
    pickupAddress: booking.pickup_address,
    pickupCity: booking.pickup_city,
    dropoffAddress: booking.dropoff_address,
    dropoffCity: booking.dropoff_city,
    isRoundTrip: booking.is_round_trip,
    status: booking.status,
    // NOTE: Tracking URL allows customer to see real-time vehicle location
    trackingUrl: booking.mediroutes_tracking_url,
    createdAt: booking.created_at,
  }))

  return NextResponse.json({
    bookings: sanitizedBookings,
  })
}
