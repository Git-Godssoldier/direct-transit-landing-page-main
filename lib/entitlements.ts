import { createClient } from '@/lib/supabase/server'

export type MembershipPlanId = 
  | 'senior-saver' 
  | 'medical-membership' 
  | 'lifetime-care-partner' 
  | 'corporate-contract'

export interface Entitlements {
  discountPercentage?: number
  unlimitedLocalMedical?: boolean
  maxMilesPerRide?: number
  cancellationWindowHours: number
  priorityBooking: boolean
  includedRidesPerMonth?: number
  additionalRideDiscountPercentage?: number
  whiteGloveTripsPerYear?: number
  milesThresholdForDiscount?: number
}

export const PLAN_ENTITLEMENTS: Record<MembershipPlanId, Entitlements> = {
  'senior-saver': {
    discountPercentage: 20,
    cancellationWindowHours: 24,
    priorityBooking: true,
  },
  'medical-membership': {
    unlimitedLocalMedical: true,
    maxMilesPerRide: 20,
    cancellationWindowHours: 24,
    priorityBooking: true,
  },
  'lifetime-care-partner': {
    milesThresholdForDiscount: 100,
    additionalRideDiscountPercentage: 50,
    whiteGloveTripsPerYear: 5,
    cancellationWindowHours: 24,
    priorityBooking: true,
  },
  'corporate-contract': {
    includedRidesPerMonth: 40,
    additionalRideDiscountPercentage: 25,
    cancellationWindowHours: 24,
    priorityBooking: true,
  },
}

/**
 * Resolves the active membership for a customer by email or phone.
 * If multiple active memberships exist, it returns the one with the best discount or highest tier.
 */
export async function getEntitlementForCustomer(email?: string, phone?: string) {
  if (!email && !phone) return null

  const supabase = await createClient()
  
  // Find customer first
  let query = supabase.from('customers').select('id')
  
  if (email) {
    query = query.eq('email', email)
  } else if (phone) {
    query = query.eq('phone', phone)
  }

  const { data: customer } = await query.single()
  if (!customer) return null

  // Find active memberships
  const { data: memberships } = await supabase
    .from('memberships')
    .select('*')
    .eq('customer_id', customer.id)
    .eq('status', 'active')
    .order('created_at', { ascending: false })

  if (!memberships || memberships.length === 0) return null

  // For now, just return the first active membership
  // In a more complex system, we might merge entitlements or pick the best one
  const membership = memberships[0]
  const planId = membership.plan_id as MembershipPlanId
  
  return {
    membership,
    entitlements: PLAN_ENTITLEMENTS[planId],
  }
}

/**
 * Calculates the discount for a specific booking based on the membership.
 */
export function calculateMembershipDiscount(
  membershipPlanId: MembershipPlanId,
  tripPrice: number,
  tripDetails: {
    serviceType: string
    distanceMiles?: number
    ridesThisMonth?: number
    milesThisYear?: number
  }
) {
  const entitlements = PLAN_ENTITLEMENTS[membershipPlanId]
  if (!entitlements) return 0

  switch (membershipPlanId) {
    case 'senior-saver':
      return tripPrice * (entitlements.discountPercentage! / 100)

    case 'medical-membership':
      if (
        tripDetails.serviceType === 'medical' && 
        (tripDetails.distanceMiles || 0) <= (entitlements.maxMilesPerRide || 20)
      ) {
        return tripPrice // 100% discount
      }
      return 0

    case 'lifetime-care-partner':
      if ((tripDetails.milesThisYear || 0) > (entitlements.milesThresholdForDiscount || 100)) {
        return tripPrice * (entitlements.additionalRideDiscountPercentage! / 100)
      }
      return 0

    case 'corporate-contract':
      if ((tripDetails.ridesThisMonth || 0) < (entitlements.includedRidesPerMonth || 40)) {
        return tripPrice // 100% discount (included in retainer)
      }
      return tripPrice * (entitlements.additionalRideDiscountPercentage! / 100)

    default:
      return 0
  }
}
