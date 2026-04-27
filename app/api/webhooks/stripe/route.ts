import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { getStripe } from '@/lib/stripe/client'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  const stripe = getStripe()
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim()

  if (!webhookSecret) {
    return NextResponse.json(
      { error: 'Webhook secret not configured. Add STRIPE_WEBHOOK_SECRET in Vercel (from Stripe Dashboard → Webhooks → Signing secret).' },
      { status: 503 }
    )
  }

  const body = await request.text()
  const sig = request.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret)
  } catch (err: any) {
    console.error(`Webhook Error: ${err.message}`)
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
  }

  const supabase = await createClient()

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        const { planId, customerEmail } = session.metadata || {}
        const stripeCustomerId = session.customer as string
        const email = customerEmail || session.customer_details?.email

        if (!email) break

        // Upsert customer
        const { data: customer, error: customerError } = await supabase
          .from('customers')
          .upsert(
            { 
              email, 
              stripe_customer_id: stripeCustomerId,
              name: session.customer_details?.name || undefined,
            },
            { onConflict: 'email' }
          )
          .select()
          .single()

        if (customerError) {
          console.error('Customer upsert error:', customerError)
          break
        }

        // Create membership
        const { error: membershipError } = await supabase
          .from('memberships')
          .upsert(
            {
              customer_id: customer.id,
              plan_id: planId,
              status: 'active',
              stripe_subscription_id: session.subscription as string,
              stripe_price_id: session.line_items?.data[0]?.price?.id || undefined,
              current_period_start: new Date().toISOString(),
            },
            { onConflict: 'stripe_subscription_id' }
          )

        if (membershipError) {
          console.error('Membership create error:', membershipError)
        }
        break
      }

      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        const status = subscription.status === 'active' ? 'active' : 
                       subscription.status === 'canceled' ? 'canceled' :
                       subscription.status === 'past_due' ? 'past_due' :
                       subscription.status === 'unpaid' ? 'unpaid' : 'incomplete'

        // Access period end from subscription items (Stripe API 2025+)
        const periodEnd = (subscription as any).current_period_end ?? 
                          subscription.items?.data[0]?.current_period_end
        const cancelAtPeriodEnd = (subscription as any).cancel_at_period_end ?? false

        const updateData: Record<string, unknown> = { status }
        if (periodEnd) {
          updateData.current_period_end = new Date(periodEnd * 1000).toISOString()
        }
        updateData.cancel_at_period_end = cancelAtPeriodEnd

        await supabase
          .from('memberships')
          .update(updateData)
          .eq('stripe_subscription_id', subscription.id)
        break
      }

      default:
        console.log(`Unhandled event type ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook processing error:', error)
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
  }
}
