import { NextRequest, NextResponse } from 'next/server'
import { getStripe } from '@/lib/stripe/client'

export async function POST(request: NextRequest) {
  const stripe = getStripe()
  try {
    const { stripeCustomerId } = await request.json()

    if (!stripeCustomerId) {
      return NextResponse.json({ error: 'Customer ID is required' }, { status: 400 })
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: stripeCustomerId,
      return_url: `${request.nextUrl.origin}/membership/dashboard`,
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Billing portal error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
