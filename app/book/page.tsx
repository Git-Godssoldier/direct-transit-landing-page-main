import type { Metadata } from "next"
import { Suspense } from "react"
import { BookingForm } from "@/components/booking/booking-form"
import { Shield, Clock, Star, Phone, MapPin, User, FileCheck } from "lucide-react"

export const metadata: Metadata = {
  title: "Book Your Ride | Direct Transit Chicago",
  description: "Book safe, reliable senior and medical transportation in Chicagoland. Same-day booking available. Insurance-friendly billing.",
}

const trustCallouts = [
  { icon: Clock, label: "Same-day booking" },
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Star, label: "4.9 Star Rating" },
]

// Skeleton loader for BookingForm while useSearchParams resolves
function BookingFormSkeleton() {
  const mainSteps = [
    { num: 1, label: "Trip", icon: MapPin },
    { num: 2, label: "Contact", icon: User },
    { num: 3, label: "Review", icon: FileCheck },
  ]

  return (
    <div className="space-y-6 animate-pulse">
      {/* Stepper skeleton */}
      <div className="flex items-center justify-center gap-0 mb-8">
        {mainSteps.map(({ num, label, icon: Icon }) => (
          <div key={num} className="flex items-center">
            <div className="flex flex-col items-center shrink-0">
              <span className={`flex items-center justify-center w-10 h-10 rounded-full ${
                num === 1 ? "bg-primary/50 text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}>
                <Icon className="h-4 w-4" />
              </span>
              <span className="mt-1.5 text-xs font-medium text-muted-foreground">{label}</span>
            </div>
            {num < 3 && (
              <div className="w-8 sm:w-12 h-0.5 mx-0.5 sm:mx-1 shrink-0 bg-muted" />
            )}
          </div>
        ))}
      </div>

      {/* Form card skeleton */}
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
        <div className="h-6 w-48 bg-muted rounded mb-2" />
        <div className="h-4 w-64 bg-muted/60 rounded mb-6" />
        
        {/* Service type buttons skeleton */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-10 w-28 bg-muted/50 rounded-full" />
          ))}
        </div>
        
        {/* Next button skeleton */}
        <div className="h-14 w-full bg-muted rounded-full" />
      </div>
    </div>
  )
}

export default function BookPage() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-muted/30 to-background py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Centered header */}
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-secondary mb-4">
            Book Your Ride
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Complete your booking in minutes. We&apos;ll confirm within 30 minutes.
          </p>
        </div>

        {/* Main booking form - centered */}
        <div className="max-w-4xl mx-auto">
          <Suspense fallback={<BookingFormSkeleton />}>
            <BookingForm />
          </Suspense>
        </div>

        {/* Trust callouts */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {trustCallouts.map((callout, index) => {
            const Icon = callout.icon
            return (
              <div
                key={index}
                className="inline-flex items-center gap-2 px-5 py-3 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
              >
                <Icon className="h-4 w-4" />
                {callout.label}
              </div>
            )
          })}
        </div>

        {/* Phone CTA */}
        <div className="text-center mt-8">
          <a 
            href="tel:+18886516944" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Phone className="h-4 w-4" />
            Prefer to call? (888) 651-6944
          </a>
        </div>
      </div>
    </section>
  )
}
