import { NextRequest, NextResponse } from 'next/server'
import { getStripe } from '@/lib/stripe/client'
import { pricingPlans } from '@/lib/pricing'

export async function POST(request: NextRequest) {
  const stripe = getStripe()
  try {
    const { planId, customerEmail } = await request.json()

    if (!planId) {
      return NextResponse.json({ error: 'Plan ID is required' }, { status: 400 })
    }

    const plan = pricingPlans.find((p) => p.id === planId)

    if (!plan || !plan.stripePriceId) {
      return NextResponse.json({ error: 'Invalid plan or missing Stripe configuration' }, { status: 404 })
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: plan.stripePriceId,
          quantity: 1,
        },
      ],
      mode: plan.paymentMode || 'subscription',
      customer_email: customerEmail,
      success_url: `${request.nextUrl.origin}/membership/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.nextUrl.origin}/pricing`,
      metadata: {
        planId: plan.id,
        customerEmail: customerEmail || '',
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
