"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Settings, Loader2 } from 'lucide-react'

export default function PortalButton({ stripeCustomerId }: { stripeCustomerId?: string }) {
  const [loading, setLoading] = useState(false)

  const handlePortal = async () => {
    if (!stripeCustomerId) {
      alert('Billing management is not available for this account type. Please call support.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/membership/portal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stripeCustomerId }),
      })

      const data = await response.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('Failed to create portal session')
      }
    } catch (error) {
      console.error(error)
      alert('Failed to connect to the billing portal. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button 
      variant="outline" 
      onClick={handlePortal} 
      disabled={loading}
      className="rounded-full border-border hover:bg-white transition-all h-12 px-6"
    >
      {loading ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <>
          <Settings className="mr-2 h-4 w-4" />
          Manage Billing
        </>
      )}
    </Button>
  )
}
