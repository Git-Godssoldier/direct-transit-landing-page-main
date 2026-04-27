import Link from 'next/link'
import Stripe from 'stripe'
import { pricingPlans } from '@/lib/pricing'
import { CheckCircle, ArrowRight, Mail, LayoutDashboard } from 'lucide-react'
import { Button } from '@/components/ui/button'

function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY is not configured')
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2025-01-27.acacia' as Stripe.LatestApiVersion,
  })
}

interface PageProps {
  searchParams: Promise<{ session_id: string }>
}

export default async function ConfirmationPage({ searchParams }: PageProps) {
  const { session_id } = await searchParams

  if (!session_id) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Invalid Session</h1>
          <Button asChild rounded-full>
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      </div>
    )
  }

  // Fetch session server-side
  const stripe = getStripe()
  const session = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ['line_items', 'customer'],
  })

  const planId = session.metadata?.planId
  const plan = pricingPlans.find((p) => p.id === planId)
  const email = session.customer_details?.email

  return (
    <div className="min-h-screen bg-background py-16 lg:py-24">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle className="h-12 w-12 text-primary" />
        </div>

        <h1 className="font-display text-4xl md:text-5xl uppercase text-secondary mb-4">
          Welcome to the Club!
        </h1>
        <p className="text-xl text-muted-foreground mb-12">
          Your {plan?.name || 'membership'} is now active. We&apos;ve sent a receipt and activation link to <strong>{email}</strong>.
        </p>

        <div className="bg-white rounded-3xl shadow-xl border border-border p-8 md:p-10 mb-12 text-left">
          <h2 className="font-display text-2xl uppercase text-secondary mb-6 border-b pb-4">Order Summary</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Plan</span>
              <span className="font-semibold">{plan?.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Status</span>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase">Active</span>
            </div>
            <div className="flex justify-between items-center text-lg pt-4 border-t border-border">
              <span className="font-medium text-secondary">Total Paid</span>
              <span className="font-bold text-primary">${(session.amount_total || 0) / 100}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="flex-1 h-14 text-lg rounded-full shadow-lg" size="lg">
              <Link href="/membership/dashboard">
                <LayoutDashboard className="mr-2 h-5 w-5" />
                Access Dashboard
              </Link>
            </Button>
            <Button asChild variant="outline" className="flex-1 h-14 text-lg rounded-full" size="lg">
              <Link href="/book">
                Book Your First Ride
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Mail className="h-4 w-4" />
          Didn&apos;t get the email? <button className="underline hover:text-primary transition-colors">Resend magic link</button>
        </div>
      </div>
    </div>
  )
}
