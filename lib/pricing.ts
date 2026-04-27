export interface PricingPlan {
  id: string
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  ctaLabel: string
  /** When set, CTA uses this href instead of /book (e.g. tel: for sales). */
  ctaHref?: string
  category?: "trips" | "passes" | "addon" | "annual" | "corporate"
  stripePriceId?: string
  paymentMode?: "subscription" | "payment"
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "pay-per-trip",
    name: "Pay-Per-Trip Standard",
    price: "$49",
    period: "base (up to 15 miles)",
    description:
      "Transparent flat-rate: $49 base (up to 15 miles) plus $2.49 per additional mile, door-to-door escort included. Same-day and last-minute bookings allowed with a $10 priority fee.",
    features: [
      "Ideal for occasional users and single rides",
      "Accepts private insurance, card, Zelle, PayPal",
      "Clear itemized receipts for reimbursement",
    ],
    ctaLabel: "Book a ride",
    category: "trips",
  },
  {
    id: "pay-as-you-go",
    name: "Transparent Pay-As-You-Go",
    price: "$39–$59",
    period: "base",
    description:
      "Exact trip estimate provided at booking (no hidden fees): $59 base for airport pickups (within 25 miles) or $39 base for short local medical trips (up to 10 miles) with $1.99/mile after. Accepts insurance and offers invoicing to family members.",
    features: [
      "Lowest barrier to try — clear receipts and easy payment",
      "Reduces objections from cost-sensitive caregivers",
      "Invoicing to family members available",
    ],
    ctaLabel: "Book a ride",
    category: "trips",
  },
  {
    id: "caregiver-pass",
    name: "Caregiver Monthly Pass",
    price: "$79",
    period: "/month",
    description:
      "$79/month subscription billed monthly with a 30-day cancel policy. Includes up to 6 local one-way trips (each up to 15 miles) per month, 20% off additional trips, and priority booking for medical appointments.",
    features: [
      "Designed for moderately frequent users",
      "Predictable budgeting and faster confirmations",
      "Cancel anytime with 30-day notice",
    ],
    ctaLabel: "Get the pass",
    category: "passes",
  },
  {
    id: "family-pack",
    name: "Family 10-Ride Pack",
    price: "$449",
    period: "prepaid",
    description:
      "Prepaid pack for $449 (10 one-way local rides, expires 12 months) that can be shared among family members and used for airport, medical, or event trips. Includes one free airport meet-and-greet up to O'Hare or Midway.",
    features: [
      "Shareable among family members",
      "Airport, medical, or event trips",
      "One free airport meet-and-greet (O'Hare or Midway)",
      "Low administrative friction, bulk savings",
    ],
    ctaLabel: "Buy the pack",
    category: "passes",
  },
  {
    id: "insurance-concierge",
    name: "Insurance Concierge Add-on",
    price: "$29",
    period: "/month or $7/trip",
    description:
      "$29/month or $7/trip add-on that handles verification, claims paperwork, and pre-authorization attempts for private-pay and some insurer reimbursements. Reduces admin work for caregivers and resolves billing uncertainty.",
    features: [
      "Verification, claims paperwork, and pre-authorization",
      "Private-pay and some insurer reimbursements",
      "Shortens the sales cycle by resolving billing uncertainty",
    ],
    ctaLabel: "Add to booking",
    ctaHref: "/book",
    category: "addon",
  },
  {
    id: "senior-saver",
    name: "Senior Saver Annual Card",
    price: "$199",
    period: "/year",
    description:
      "$199/year gives seniors on fixed incomes 20% off all standard trips, flexible cancellation up to 24 hours, and access to a monthly priority booking window. A gentle discount program that increases retention.",
    features: [
      "20% off all standard trips",
      "Flexible cancellation up to 24 hours",
      "Monthly priority booking window",
    ],
    ctaLabel: "Get the card",
    ctaHref: "/membership/senior-saver",
    category: "annual",
    stripePriceId: "price_senior_saver_annual",
    paymentMode: "subscription",
  },
  {
    id: "medical-membership",
    name: "Medical Membership — Annual Premium",
    price: "$599",
    period: "/year",
    description:
      "$599/year (or $59/month billed annually) for unlimited local medical transports up to 20 miles per ride with priority same-day dispatch, coordination with clinics, and dedicated account manager. Converts frequent medical riders into a high-value subscription.",
    features: [
      "Unlimited local medical transports up to 20 miles per ride",
      "Priority same-day dispatch",
      "Coordination with clinics and dedicated account manager",
      "Predictable revenue and strong retention",
    ],
    ctaLabel: "Join medical membership",
    ctaHref: "/membership/medical-membership",
    category: "annual",
    stripePriceId: "price_medical_membership_annual",
    paymentMode: "subscription",
  },
  {
    id: "lifetime-care-partner",
    name: "Lifetime Care Partner",
    price: "$1,999",
    period: "one-time",
    description:
      "One-time $1,999 lifetime membership for heavy users or small assisted-living partners. Grants priority scheduling, 50% off standard fares after the first 100 miles each year, concierge insurance billing assistance, and white-glove escorting for 5 trips per year.",
    features: [
      "Priority scheduling",
      "50% off standard fares after first 100 miles each year",
      "Concierge insurance billing assistance",
      "5 white-glove escort trips per year",
    ],
    ctaLabel: "Inquire",
    ctaHref: "/membership/lifetime-care-partner",
    category: "annual",
    stripePriceId: "price_lifetime_care_partner_one_time",
    paymentMode: "payment",
  },
  {
    id: "corporate-contract",
    name: "Corporate/Clinic Contract Package",
    price: "$2,500",
    period: "/month retainer",
    description:
      "$2,500/month retainer for clinics or case-management teams. Covers up to 40 medical rides per month (additional rides at 25% discounted rate) plus monthly reporting and reimbursement paperwork support. Positions Direct Transit as the preferred vendor for clinics and care managers.",
    features: [
      "Up to 40 medical rides per month included",
      "Additional rides at 25% discounted rate",
      "Monthly reporting and reimbursement paperwork support",
      "Predictable recurring revenue for your organization",
    ],
    ctaLabel: "Contact sales",
    ctaHref: "tel:+18886516944",
    category: "corporate",
    stripePriceId: "price_corporate_contract_monthly",
    paymentMode: "subscription",
  },
]

const categoryOrder: PricingPlan["category"][] = ["trips", "passes", "addon", "annual", "corporate"]
const categoryLabels: Record<NonNullable<PricingPlan["category"]>, string> = {
  trips: "Pay-as-you-go & standard trips",
  passes: "Monthly passes & ride packs",
  addon: "Add-ons",
  annual: "Annual & lifetime memberships",
  corporate: "For clinics & organizations",
}

export function getPricingPlansByCategory(): { label: string; plans: PricingPlan[] }[] {
  const byCategory = new Map<PricingPlan["category"], PricingPlan[]>()
  for (const plan of pricingPlans) {
    const cat = plan.category ?? "trips"
    if (!byCategory.has(cat)) byCategory.set(cat, [])
    byCategory.get(cat)!.push(plan)
  }
  type Cat = NonNullable<PricingPlan["category"]>
  return categoryOrder
    .filter((cat): cat is Cat => cat != null && byCategory.has(cat))
    .map((cat) => ({ label: categoryLabels[cat], plans: byCategory.get(cat)! }))
}
