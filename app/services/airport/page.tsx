import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Plane,
  Clock,
  Briefcase,
  CheckCircle,
  MapPin,
  Star,
  Hotel,
  ArrowRight,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"

export const metadata: Metadata = {
  title: "Airport & Hotel Pickups | Direct Transit Chicago",
  description: "O'Hare and Midway airport transfers. Professional operators, spacious vehicles, flight tracking. Hotel pickups available.",
  keywords: "O'Hare airport transport, Midway airport pickup, Chicago airport shuttle, hotel pickup Chicago",
}

const airports = [
  {
    name: "O'Hare International (ORD)",
    description: "Chicago's main international airport. We pick up from all terminals.",
    features: ["All terminals served", "Flight tracking", "Meet & greet option"],
  },
  {
    name: "Midway International (MDW)",
    description: "Chicago's southwest side airport. Convenient pickup from arrivals.",
    features: ["Arrivals pickup", "Luggage assistance", "Flexible timing"],
  },
]

const features = [
  {
    icon: Plane,
    title: "Flight Tracking",
    description: "We monitor your flight status so we're ready when you land, even if your flight is early or delayed.",
  },
  {
    icon: Clock,
    title: "No Waiting",
    description: "Skip the rideshare surge pricing and long waits. We're there when you need us.",
  },
  {
    icon: Briefcase,
    title: "Luggage Assistance",
    description: "Our drivers help with luggage and ensure it's safely loaded in our spacious vehicles.",
  },
  {
    icon: Hotel,
    title: "Hotel Pickups",
    description: "Heading to the airport from your hotel? We'll pick you up right at the door.",
  },
]

const benefits = [
  "Professional, uniformed operators",
  "Spacious, clean vehicles",
  "Flight monitoring and adjustments",
  "Door-to-door service",
  "Competitive flat rates",
  "No surge pricing surprises",
  "24/7 availability",
  "Multiple payment options",
]

const testimonials = [
  {
    quote: "Booked an airport pickup for my elderly mother visiting from Florida. The driver helped with luggage and made sure she got home safely.",
    author: "Michael T.",
    location: "Chicago",
  },
  {
    quote: "No more parking hassles at O'Hare. Direct Transit picks me up and drops me off right at my door.",
    author: "Karen L.",
    location: "Naperville",
  },
]

export default function AirportTransportPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                Airport & Hotel Transfers
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-secondary">
                Stress-Free Airport Pickups
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Direct Transit provides tailored pickups from O&apos;Hare and Midway airports. 
                Skip the rideshare hassles and experience a professional operator with a spacious, 
                clean vehicle waiting for you.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Plane className="h-4 w-4 text-primary" />
                  <span>O&apos;Hare & Midway</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Flight Tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <Hotel className="h-4 w-4 text-primary" />
                  <span>Hotel Pickups</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/book?service=airport">Book Airport Transfer</Link>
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
                  src="/images/driver-airport-concierge.png"
                  alt="Driver assisting wheelchair user at airport with airline concierge"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Airports Served */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Airports We Serve
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {airports.map((airport) => (
              <Card key={airport.name}>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <Plane className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{airport.name}</CardTitle>
                      <CardDescription className="text-base mt-1">
                        {airport.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {airport.features.map((feature) => (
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

      {/* Features */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Why Skip the Rideshare
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Airport travel is stressful enough. Our service removes the uncertainty and provides 
              a premium experience at competitive rates.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="flex gap-4">
                <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg text-secondary">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits List */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                The Direct Transit Difference
              </h2>
              <p className="text-muted-foreground text-lg">
                We&apos;re not a rideshare. We&apos;re a professional transportation service that 
                prioritizes your comfort and convenience.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="space-y-6">
              {testimonials.map((testimonial, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-foreground mb-4">&ldquo;{testimonial.quote}&rdquo;</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.author}, {testimonial.location}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Partnership */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <Card className="bg-secondary/50">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Hotel className="h-6 w-6 text-primary" />
                    <Badge variant="secondary">For Hotels</Badge>
                  </div>
                  <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                    Hotel Concierge Partnership
                  </h2>
                  <p className="text-muted-foreground">
                    We partner with downtown and airport hotels to provide airport concierge 
                    service for senior or medical guests. Offer your guests a premium pickup 
                    experience with priority service.
                  </p>
                  <Button variant="outline" asChild>
                    <Link href="/partners/hospitality" className="flex items-center gap-2">
                      Learn About Hotel Partnerships
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Commission structure available</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Priority pickup windows</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Co-branded materials for concierge desk</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Dedicated booking line for hotels</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <MapPin className="h-12 w-12 text-primary mx-auto" />
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Serving All of Chicagoland
            </h2>
            <p className="text-muted-foreground">
              We provide airport transfers to and from anywhere within our 100-mile service radius. 
              That includes Chicago and all surrounding suburbs in Illinois, Wisconsin, and Indiana.
            </p>
            <Button variant="outline" asChild>
              <Link href="/areas">View All Service Areas</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Ready for a Stress-Free Airport Experience?
            </h2>
            <p className="text-primary-foreground/80">
              Book your airport transfer online or call us. First-time customers get 25% off their first ride.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/book?service=airport">Book Airport Transfer</Link>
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
