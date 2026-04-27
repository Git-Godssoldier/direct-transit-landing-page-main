import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { signToken } from '@/lib/tokens'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    const supabase = await createClient()
    
    // Check if customer exists and has an active membership
    const { data: customer } = await supabase
      .from('customers')
      .select('id, email, memberships(id, status)')
      .eq('email', email)
      .single()

    if (!customer) {
      // Return 200 even if not found to prevent email enumeration
      return NextResponse.json({ success: true })
    }

    const activeMembership = customer.memberships?.find((m: any) => m.status === 'active')
    if (!activeMembership) {
      return NextResponse.json({ success: true })
    }

    const token = await signToken({ 
      email: customer.email, 
      membershipId: activeMembership.id 
    })

    const magicLink = `${request.nextUrl.origin}/membership/dashboard?token=${token}`

    // NOTE: In a real app, you would send this link via email (Resend, SendGrid, etc.)
    // For this implementation, we'll log it to console or assume the user sees it in their email.
    console.log(`MAGIC LINK FOR ${email}: ${magicLink}`)

    // If using a mail provider:
    // await sendMagicLinkEmail(email, magicLink)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Magic link error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
