import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Phone } from "lucide-react"
import { getPricingPlansByCategory, type PricingPlan } from "@/lib/pricing"

export const metadata: Metadata = {
  title: "Pricing | Plans for Every Need | Direct Transit Chicago",
  description:
    "Simple, transparent pricing: pay-as-you-go, monthly passes, annual memberships, insurance concierge, and corporate contracts. Choose the plan that fits your needs.",
}

function PlanCard({ plan }: { plan: PricingPlan }) {
  const href = plan.ctaHref ?? "/book"
  const isExternal = href.startsWith("tel:") || href.startsWith("mailto:")

  const ctaClassName =
    "group inline-flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors mt-4"

  return (
    <Card
      id={plan.id}
      className="flex flex-col border-2 hover:border-primary/30 transition-colors"
    >
      <CardHeader>
        <CardTitle className="font-display text-xl uppercase text-secondary">
          {plan.name}
        </CardTitle>
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-3xl font-bold text-primary">{plan.price}</span>
          {plan.period && (
            <span className="text-muted-foreground text-sm">{plan.period}</span>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {plan.description}
        </p>
        <ul className="space-y-2 flex-1">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        {isExternal ? (
          <a href={href} className={ctaClassName}>
            {plan.ctaLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        ) : (
          <Link href={href} className={ctaClassName}>
            {plan.ctaLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </CardContent>
    </Card>
  )
}

export default function PricingPage() {
  const sections = getPricingPlansByCategory()

  return (
    <>
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Simple, transparent pricing
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-secondary mb-4">
              Plans for Every Need
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pay-as-you-go, monthly passes, annual memberships, add-ons, and corporate contracts. Choose what fits.
            </p>
          </div>

          <div className="space-y-14 max-w-6xl mx-auto">
            {sections.map(({ label, plans }) => (
              <div key={label}>
                <h2 className="font-display text-2xl uppercase text-secondary mb-6 border-b border-border pb-2">
                  {label}
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {plans.map((plan) => (
                    <PlanCard key={plan.id} plan={plan} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-muted-foreground mb-4">Questions about which plan is right for you?</p>
            <a
              href="tel:+18886516944"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
            >
              <Phone className="h-4 w-4" />
              Call (888) 651-6944
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
