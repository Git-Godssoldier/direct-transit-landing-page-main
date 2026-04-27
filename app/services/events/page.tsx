import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Users,
  Calendar,
  MapPin,
  CheckCircle,
  PartyPopper,
  Briefcase,
  Trophy,
  Camera,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"

export const metadata: Metadata = {
  title: "Private Events Transport | Direct Transit Chicago",
  description: "Private transportation for groups of 10 or less in Chicago. Company outings, city tours, kid sports groups, and special occasions.",
  keywords: "private event transport Chicago, group transportation, company outing transport, sports team transport Chicago",
}

const eventTypes = [
  {
    icon: Briefcase,
    title: "Company Outings",
    description: "Team building events, corporate dinners, conference shuttles, and business meetings.",
    features: ["Professional service", "Flexible scheduling", "Invoice billing"],
  },
  {
    icon: Camera,
    title: "City Tours",
    description: "Chicago sightseeing, architecture tours, neighborhood exploration, and custom routes.",
    features: ["Local knowledge", "Flexible stops", "Photo opportunities"],
  },
  {
    icon: Trophy,
    title: "Sports Groups",
    description: "Kid sports teams, tournaments, practice sessions, and game day transport.",
    features: ["Safe for kids", "Equipment space", "On-time arrival"],
  },
  {
    icon: PartyPopper,
    title: "Special Occasions",
    description: "Birthdays, anniversaries, family reunions, religious celebrations, and more.",
    features: ["Celebratory service", "Group coordination", "Door-to-door pickup"],
  },
]

const benefits = [
  {
    title: "Groups Up to 10",
    description: "Spacious vehicles comfortable for groups, with room for luggage and equipment.",
  },
  {
    title: "Professional Operators",
    description: "Experienced drivers who know Chicago and provide courteous, professional service.",
  },
  {
    title: "Flexible Scheduling",
    description: "Book one-way, round-trip, or hourly service. We work around your event schedule.",
  },
  {
    title: "Clean Vehicles",
    description: "Well-maintained, sanitized vehicles that make a good impression.",
  },
  {
    title: "Reliable Service",
    description: "On-time pickups and drop-offs so your event runs smoothly.",
  },
  {
    title: "Simple Booking",
    description: "Easy online booking or call to discuss custom arrangements.",
  },
]

export default function EventsTransportPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                Private Events Transport
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-secondary">
                Group Transportation for Special Occasions
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Direct Transit provides transport for groups of 10 or less going to private events, 
                company outings, city tours, and kid sports groups. Professional service, spacious 
                vehicles, and reliable scheduling.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <span>Up to 10 Passengers</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>Flexible Scheduling</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Chicagoland Wide</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/book?service=events">Book Event Transport</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href={companyInfo.contact.phoneTel} className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    {companyInfo.contact.phone}
                  </a>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-4/3 rounded-2xl overflow-hidden relative">
                <Image
                  src="/images/special-events.png"
                  alt="Grandmother arriving at wedding in wheelchair assisted by driver"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Events We Serve
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From corporate outings to family celebrations, we provide reliable transportation for groups of all types.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {eventTypes.map((event) => (
              <Card key={event.title}>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <event.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{event.title}</CardTitle>
                      <CardDescription className="text-base mt-1">
                        {event.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {event.features.map((feature) => (
                      <Badge key={feature} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Why Choose Direct Transit for Your Event
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex items-start gap-4">
                <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Info */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto">
            <CardContent className="p-8 md:p-12">
              <div className="text-center space-y-6">
                <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                  Custom Quotes for Your Event
                </h2>
                <p className="text-muted-foreground">
                  Every event is unique. Contact us with your details — pickup location, 
                  destination, group size, and schedule — and we&apos;ll provide a competitive quote 
                  within 24 hours.
                </p>
                <div className="grid grid-cols-3 gap-4 py-6 border-y border-border">
                  <div>
                    <p className="text-2xl font-bold text-primary">10</p>
                    <p className="text-xs text-muted-foreground">Max Passengers</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">100mi</p>
                    <p className="text-xs text-muted-foreground">Service Radius</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">24/7</p>
                    <p className="text-xs text-muted-foreground">Availability</p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" asChild>
                    <Link href="/book?service=events">Request a Quote</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href={companyInfo.contact.phoneTel} className="flex items-center gap-2">
                      <Phone className="h-5 w-5" />
                      {companyInfo.contact.phone}
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Planning a Group Event?
            </h2>
            <p className="text-primary-foreground/80">
              Let us handle the transportation so you can focus on enjoying the occasion. 
              Book online or call to discuss your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/book?service=events">Book Event Transport</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent">
                <a href={companyInfo.contact.phoneTel} className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  {companyInfo.contact.phone}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
