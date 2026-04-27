// Distance-based fare calculation

export type ServiceType = "medical" | "senior" | "airport" | "events"

export interface FareBreakdown {
  baseFare: number
  includedMiles: number
  extraMiles: number
  perMileRate: number
  mileageCharge: number
  total: number
}

// Pricing tiers based on service type
const PRICING_TIERS: Record<ServiceType, { base: number; included: number; perMile: number }> = {
  airport: { base: 59, included: 25, perMile: 1.99 },
  medical: { base: 39, included: 10, perMile: 1.99 },
  senior: { base: 39, included: 10, perMile: 1.99 },
  events: { base: 49, included: 15, perMile: 2.49 },
}

// Default tier for unknown service types
const DEFAULT_TIER = PRICING_TIERS.events

/**
 * Calculate fare based on distance and service type
 * 
 * Formula: baseFare + max(0, distance - includedMiles) * perMileRate
 */
export function calculateFareFromDistance(
  distanceMiles: number,
  serviceType: ServiceType | string
): FareBreakdown {
  const tier = PRICING_TIERS[serviceType as ServiceType] ?? DEFAULT_TIER
  
  const extraMiles = Math.max(0, distanceMiles - tier.included)
  const mileageCharge = extraMiles * tier.perMile
  const total = tier.base + mileageCharge

  return {
    baseFare: tier.base,
    includedMiles: tier.included,
    extraMiles: Math.round(extraMiles * 100) / 100,
    perMileRate: tier.perMile,
    mileageCharge: Math.round(mileageCharge * 100) / 100,
    total: Math.round(total * 100) / 100,
  }
}

/**
 * Format fare for display
 */
export function formatFare(amount: number): string {
  return `$${amount.toFixed(2)}`
}

/**
 * Get fare estimate text for display
 */
export function getFareEstimateText(breakdown: FareBreakdown): string {
  if (breakdown.extraMiles > 0) {
    return `${formatFare(breakdown.baseFare)} base + ${formatFare(breakdown.mileageCharge)} (${breakdown.extraMiles.toFixed(1)} extra mi × $${breakdown.perMileRate}/mi)`
  }
  return `${formatFare(breakdown.baseFare)} base (${breakdown.includedMiles} mi included)`
}
