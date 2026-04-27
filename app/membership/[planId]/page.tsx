import { notFound } from 'next/navigation'
import Link from 'next/link'
import { pricingPlans } from '@/lib/pricing'
import { CheckCircle, ArrowLeft, Shield, Clock, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import PurchaseButton from './purchase-button'

interface PageProps {
  params: Promise<{ planId: string }>
}

export default async function MembershipDetailPage({ params }: PageProps) {
  const { planId } = await params
  const plan = pricingPlans.find((p) => p.id === planId)

  if (!plan || (plan.category !== 'annual' && plan.category !== 'corporate')) {
    notFound()
  }

  const isCorporate = plan.category === 'corporate'

  return (
    <div className="min-h-screen bg-background py-16 lg:py-24">
      <div className="container mx-auto px-6">
        <Link 
          href="/pricing" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all plans
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Plan Info */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              {plan.category === 'annual' ? 'Membership Plan' : 'Corporate Package'}
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-secondary mb-6">
              {plan.name}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {plan.description}
            </p>

            <div className="space-y-6 mb-10">
              <h2 className="font-display text-2xl uppercase text-secondary">What&apos;s Included</h2>
              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-lg">
                    <CheckCircle className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-4 pt-6 border-t border-border">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" />
                Secure Payment
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" />
                Instant Activation
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Star className="h-4 w-4 text-primary" />
                Priority Support
              </div>
            </div>
          </div>

          {/* Right Column: Checkout Card */}
          <div className="lg:sticky lg:top-32 bg-white rounded-3xl shadow-2xl p-8 md:p-10 border border-border">
            <div className="mb-8 pb-8 border-b border-border">
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-5xl font-bold text-primary">{plan.price}</span>
                {plan.period && (
                  <span className="text-muted-foreground text-lg">{plan.period}</span>
                )}
              </div>
              <p className="text-muted-foreground">
                {isCorporate 
                  ? 'Customized transport solution for your clinic or organization.' 
                  : 'Individual or family membership for consistent care and savings.'}
              </p>
            </div>

            {isCorporate ? (
              <div className="space-y-4">
                <p className="text-sm font-medium text-secondary mb-4">
                  Corporate contracts require initial setup and consultation.
                </p>
                <Button asChild className="w-full h-14 text-lg rounded-full" size="lg">
                  <a href="tel:+18886516944">Contact Sales</a>
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  Or email us at <a href="mailto:sales@direct-transit.com" className="underline">sales@direct-transit.com</a>
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <PurchaseButton planId={plan.id} />
                <p className="text-center text-xs text-muted-foreground">
                  By joining, you agree to our Terms of Service and Privacy Policy. 
                  Subscriptions can be managed or canceled anytime via the billing portal.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
