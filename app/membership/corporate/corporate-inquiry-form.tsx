"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Loader2, Send } from 'lucide-react'

export default function CorporateInquiryForm() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate form submission
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  if (submitted) {
    return (
      <div className="text-center py-12 animate-in fade-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
          <Send className="h-10 w-10" />
        </div>
        <h3 className="text-2xl font-bold text-secondary uppercase font-display mb-4">Inquiry Sent</h3>
        <p className="text-muted-foreground">
          Thank you for your interest. A member of our partnership team will reach out to you within one business day.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="orgName">Organization Name</Label>
          <Input id="orgName" placeholder="Clinic or Company Name" required className="rounded-xl h-12" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contactName">Contact Name</Label>
          <Input id="contactName" placeholder="First Last" required className="rounded-xl h-12" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Work Email</Label>
          <Input id="email" type="email" placeholder="name@organization.com" required className="rounded-xl h-12" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input id="phone" type="tel" placeholder="(312) 555-0000" required className="rounded-xl h-12" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="volume">Estimated Rides Per Month</Label>
        <Input id="volume" type="number" placeholder="e.g. 50" className="rounded-xl h-12" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Tell us about your needs</Label>
        <Textarea 
          id="notes" 
          placeholder="Special requirements, specific routes, or general questions..." 
          rows={4}
          className="rounded-xl resize-none"
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full h-14 rounded-full text-lg shadow-lg group">
        {loading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Sending Inquiry...
          </>
        ) : (
          <>
            Submit Inquiry
            <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </>
        )}
      </Button>
    </form>
  )
}
