import { Suspense } from 'react'
import { verifyToken } from '@/lib/tokens'
import { createClient } from '@/lib/supabase/server'
import { pricingPlans } from '@/lib/pricing'
import { PLAN_ENTITLEMENTS, MembershipPlanId } from '@/lib/entitlements'
import { 
  CreditCard, 
  Calendar, 
  ShieldCheck, 
  ArrowRight, 
  Settings, 
  Phone,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import PortalButton from './portal-button'
import MagicLinkForm from './magic-link-form'

interface PageProps {
  searchParams: Promise<{ token?: string }>
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const { token } = await searchParams

  if (!token) {
    return <MagicLinkForm />
  }

  const payload = await verifyToken(token)
  if (!payload) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-md w-full text-center">
          <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-4 text-secondary uppercase font-display">Link Expired</h1>
          <p className="text-muted-foreground mb-8">
            Your magic link has expired or is invalid. Please request a new one.
          </p>
          <Button asChild className="w-full rounded-full h-12">
            <Link href="/membership/dashboard">Request New Link</Link>
          </Button>
        </div>
      </div>
    )
  }

  const supabase = await createClient()
  const { data: membership } = await supabase
    .from('memberships')
    .select('*, customers(*)')
    .eq('id', payload.membershipId)
    .single()

  if (!membership) {
    return <div>Membership not found.</div>
  }

  const plan = pricingPlans.find((p) => p.id === membership.plan_id)
  const entitlements = PLAN_ENTITLEMENTS[membership.plan_id as MembershipPlanId]
  const customer = membership.customers

  return (
    <div className="min-h-screen bg-muted/30 py-12 lg:py-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="font-display text-4xl md:text-5xl uppercase text-secondary">My Membership</h1>
            <p className="text-muted-foreground">Welcome back, {customer?.name || customer?.email}</p>
          </div>
          <PortalButton stripeCustomerId={customer?.stripe_customer_id} />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Digital Card */}
          <div className="md:col-span-2 space-y-8">
            <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden group hover:scale-[1.01] transition-transform">
              {/* Background Accent */}
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-500" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <span className="text-sm font-bold uppercase tracking-widest opacity-80">Direct Transit Chicago</span>
                  <ShieldCheck className="h-8 w-8" />
                </div>
                
                <div className="mb-12">
                  <h2 className="text-3xl md:text-4xl font-display uppercase mb-2">{plan?.name}</h2>
                  <p className="font-mono text-xl tracking-wider opacity-90">
                    ID: {membership.id.slice(0, 8).toUpperCase()}
                  </p>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs uppercase opacity-60 mb-1">Member Since</p>
                    <p className="font-medium">{new Date(membership.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase opacity-60 mb-1">Status</p>
                    <p className="font-bold bg-white/20 px-3 py-1 rounded-full">{membership.status.toUpperCase()}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits List */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg">
              <h3 className="font-display text-2xl uppercase text-secondary mb-6 border-b pb-4">Member Benefits</h3>
              <ul className="grid sm:grid-cols-2 gap-6">
                {plan?.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-secondary/80">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-lg font-bold text-secondary uppercase mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Billing Info
              </h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-muted-foreground uppercase text-[10px] font-bold tracking-wider mb-1">Current Period Ends</p>
                  <p className="font-medium text-secondary">
                    {membership.current_period_end ? new Date(membership.current_period_end).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground uppercase text-[10px] font-bold tracking-wider mb-1">Auto-Renew</p>
                  <p className="font-medium text-secondary">{membership.cancel_at_period_end ? 'Off' : 'On'}</p>
                </div>
              </div>
            </div>

            <div className="bg-secondary text-secondary-foreground rounded-3xl p-8 shadow-lg">
              <h3 className="text-lg font-bold uppercase mb-4 flex items-center gap-2 text-white">
                <Phone className="h-5 w-5 text-primary" />
                Priority Support
              </h3>
              <p className="text-white/70 text-sm mb-6 leading-relaxed">
                As a member, you have a dedicated booking line and account manager.
              </p>
              <Button asChild variant="outline" className="w-full border-white/20 hover:bg-white/10 text-white rounded-full">
                <a href="tel:+18886516944">Call (888) 651-6944</a>
              </Button>
            </div>

            <Button asChild className="w-full h-14 rounded-full shadow-lg" size="lg">
              <Link href="/book">
                Book a New Ride
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
