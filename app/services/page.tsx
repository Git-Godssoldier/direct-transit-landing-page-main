import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Stethoscope,
  Users,
  PartyPopper,
  Plane,
  ArrowRight,
  Phone,
  Clock,
  Shield,
  CreditCard,
  Accessibility,
  Star,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"
import { getTestimonialById } from "@/lib/testimonials"

export const metadata: Metadata = {
  title: "Our Services | Direct Transit Chicago",
  description: "Medical transportation, senior care, private events, airport transfers, and wheelchair-accessible transport in Chicago. Certified drivers, 24/7 availability.",
}

const services = [
  {
    icon: Stethoscope,
    title: "Medical Transportation",
    description: "Non-emergency medical appointments with same-day services and last-minute trip booking options. Our drivers are certified in defensive driving and follow daily safety protocols.",
    features: [
      "Same-day booking available",
      "Clinic coordination",
      "Insurance-friendly receipts",
      "Door-to-door assistance",
    ],
    href: "/services/medical",
  },
  {
    icon: Users,
    title: "Senior Transportation",
    description: "Staff certified in handling and transporting seniors with an emphasis on caring, family-like service. We treat your loved ones as our own.",
    features: [
      "Certified senior care training",
      "Walker & wheelchair assistance",
      "Patient, unhurried service",
      "Escort to doorway",
    ],
    href: "/services/senior",
  },
  {
    icon: PartyPopper,
    title: "Private Events",
    description: "Transport for groups of 10 or less. Perfect for company outings, city tours, kid sports groups, and similar small-group needs.",
    features: [
      "Groups up to 10 passengers",
      "Flexible scheduling",
      "Professional operators",
      "Spacious, clean vehicles",
    ],
    href: "/services/events",
  },
  {
    icon: Plane,
    title: "Airport & Hotel Pickups",
    description: "Tailored pickups from O'Hare and Midway airports. Skip the rideshare hassles with a professional operator and spacious, clean vehicle.",
    features: [
      "O'Hare & Midway service",
      "Flight tracking",
      "Hotel pickups",
      "Luggage assistance",
    ],
    href: "/services/airport",
  },
]

const highlights = [
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Book anytime, ride anytime",
  },
  {
    icon: Shield,
    title: "Certified Drivers",
    description: "Background checked & trained",
  },
  {
    icon: CreditCard,
    title: "Multiple Payments",
    description: "Insurance, cards, Zelle & more",
  },
]

export default function ServicesPage() {
  const wheelchairTestimonial = getTestimonialById("wheelchair-powered")

  return (
    <>
      {/* Hero - Full bleed image */}
      <section className="relative min-h-screen">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-driver-senior.jpg"
            alt="Professional driver assisting a senior passenger"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 pt-32 pb-20 min-h-screen flex items-center">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Our Services
            </span>
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl uppercase leading-[0.9] text-white mb-6 tracking-tight">
              Transportation<br />
              <span className="text-primary">Services</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-md leading-relaxed">
              From medical appointments to airport transfers, Direct Transit provides safe, 
              reliable transportation with trained professionals serving all of Chicagoland.
            </p>
            
            {/* Pill CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Link 
                href="/book" 
                className="group inline-flex items-center bg-white text-secondary pl-8 pr-2 py-2 rounded-full text-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Book a Ride
                <span className="ml-4 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
              <a
                href={companyInfo.contact.phoneTel}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-white/30 text-white text-lg font-medium hover:bg-white/10 transition-colors"
              >
                <Phone className="h-5 w-5" />
                {companyInfo.contact.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-8 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((highlight) => (
              <div key={highlight.title} className="flex items-center justify-center gap-3">
                <highlight.icon className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-semibold text-sm">{highlight.title}</p>
                  <p className="text-xs text-muted-foreground">{highlight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              What We Offer
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Our Service Options
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <service.icon className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <CardDescription className="text-base leading-relaxed">
                        {service.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="grid grid-cols-2 gap-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link 
                    href={service.href} 
                    className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Wheelchair & Specialized Accessibility */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full">
                Specialized Accessibility
              </span>
              <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                Wheelchair & Powered Chair Transport
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                With dedicated wheelchair-accessible vehicles and specially trained drivers, Direct Transit has become the go-to provider for powered wheelchair transport. Our full fleet of {companyInfo.stats.fleetSize} vehicles is ADA-compliant, and we build lasting relationships with customers who rely on us month after month.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Accessibility className="h-5 w-5 text-primary shrink-0" />
                  Powered wheelchair transport expertise
                </li>
                <li className="flex items-center gap-2">
                  <Accessibility className="h-5 w-5 text-primary shrink-0" />
                  {companyInfo.stats.fleetSize} ADA-compliant vehicles
                </li>
                <li className="flex items-center gap-2">
                  <Accessibility className="h-5 w-5 text-primary shrink-0" />
                  Specially trained drivers
                </li>
              </ul>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors"
              >
                Book Accessible Transport
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(wheelchairTestimonial?.stars ?? 5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-lg text-secondary leading-relaxed mb-4">
                  &ldquo;{wheelchairTestimonial?.quote ?? "These guys are great. Good drivers and services for powered chair transport. Been using them for months and only had one issue during the entire time. And that wasn't even on them."}&rdquo;
                </blockquote>
                <p className="text-sm text-muted-foreground">Verified Direct Transit customer</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl uppercase text-primary-foreground mb-6">
            Ready to Ride?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-xl mx-auto">
            Book online in minutes or call our 24/7 line. First-time customers get 25% off their first ride.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/book"
              className="group inline-flex items-center bg-secondary text-white pl-8 pr-2 py-2 rounded-full text-lg font-semibold hover:bg-secondary/90 transition-colors"
            >
              Book Online Now
              <span className="ml-4 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
            <a
              href={companyInfo.contact.phoneTel}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-primary-foreground/30 text-primary-foreground text-lg font-medium hover:bg-primary-foreground/10 transition-colors"
            >
              <Phone className="h-5 w-5" />
              Call {companyInfo.contact.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
