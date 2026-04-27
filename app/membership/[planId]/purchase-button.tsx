"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Loader2, ArrowRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function PurchaseButton({ planId }: { planId: string }) {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [showEmail, setShowEmail] = useState(false)

  const handlePurchase = async () => {
    if (!showEmail) {
      setShowEmail(true)
      return
    }

    if (!email || !email.includes('@')) {
      alert('Please enter a valid email address.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId, customerEmail: email }),
      })

      const data = await response.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error(data.error || 'Failed to create checkout session')
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Something went wrong. Please try again or call support.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      {showEmail && (
        <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
          <Label htmlFor="email">Where should we send your membership details?</Label>
          <Input 
            id="email"
            type="email" 
            placeholder="your@email.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 rounded-xl border-border"
            autoFocus
          />
        </div>
      )}
      
      <Button 
        onClick={handlePurchase} 
        disabled={loading}
        className="w-full h-14 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
        size="lg"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Connecting to Secure Checkout...
          </>
        ) : (
          <>
            {showEmail ? 'Proceed to Payment' : 'Buy Now'}
            <ArrowRight className="ml-2 h-5 w-5" />
          </>
        )}
      </Button>
    </div>
  )
}
