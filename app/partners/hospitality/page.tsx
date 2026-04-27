import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Hotel,
  Phone,
  CheckCircle,
  DollarSign,
  Clock,
  Star,
  Users,
  Plane,
  FileText,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"

export const metadata: Metadata = {
  title: "Hotel & Hospitality Partners | Direct Transit Chicago",
  description: "Airport concierge partnership for hotels. Provide premium guest transportation with commission structure and co-branded materials.",
}

const benefits = [
  {
    icon: Star,
    title: "Enhanced Guest Experience",
    description: "Offer your guests a premium alternative to rideshare apps. Professional drivers, clean vehicles, and reliable service.",
  },
  {
    icon: DollarSign,
    title: "Commission Structure",
    description: "Earn a commission on every ride booked through your concierge. Additional revenue with zero operational overhead.",
  },
  {
    icon: Clock,
    title: "Priority Pickup Windows",
    description: "Your guests get priority scheduling with guaranteed pickup times, even during peak travel periods.",
  },
  {
    icon: FileText,
    title: "Co-Branded Materials",
    description: "Professional flyers and cards for your concierge desk featuring your hotel name and our service.",
  },
  {
    icon: Phone,
    title: "Dedicated Booking Line",
    description: "A dedicated phone line for hotel bookings ensures fast service and easy coordination.",
  },
  {
    icon: Users,
    title: "Special Guest Services",
    description: "Extra care for senior guests, medical travelers, and those needing mobility assistance.",
  },
]

const idealFor = [
  {
    title: "Downtown Hotels",
    description: "Guests traveling to/from O'Hare and Midway airports",
  },
  {
    title: "Airport Hotels",
    description: "Business travelers and families needing city transfers",
  },
  {
    title: "Extended Stay Properties",
    description: "Medical travelers and families visiting patients",
  },
  {
    title: "Boutique Hotels",
    description: "Guests expecting personalized service and attention",
  },
]

const guestBenefits = [
  "Flight tracking and adjusted pickup times",
  "Professional, uniformed drivers",
  "Luggage assistance at both ends",
  "Clean, spacious vehicles",
  "Mobility assistance when needed",
  "Transparent flat-rate pricing",
  "Multiple payment options",
  "24/7 availability",
]

export default function HospitalityPartnersPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                Hospitality Partnerships
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-secondary">
                Airport Concierge Partnership for Hotels
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Partner with Direct Transit to offer premium airport transfers for your guests. 
                Provide better experiences, earn commissions, and differentiate your property with 
                professional transportation service.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Plane className="h-4 w-4 text-primary" />
                  <span>O&apos;Hare & Midway</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-primary" />
                  <span>Commission Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Priority Service</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <a href="#contact">Become a Partner</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href={companyInfo.contact.phoneTel} className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    {companyInfo.contact.phone}
                  </a>
                </Button>
              </div>
            </div>

            {/* Image placeholder */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-muted overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <Hotel className="w-16 h-16 text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Premium guest transportation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Why Hotels Partner With Us
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Direct Transit helps hotels provide premium transportation while earning additional revenue.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-4">
                <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg text-secondary">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ideal For */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Ideal Partnership Fit
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {idealFor.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Experience */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                What Your Guests Get
              </h2>
              <p className="text-muted-foreground text-lg">
                When your concierge books Direct Transit, guests experience premium service 
                that reflects well on your property.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {guestBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <Card>
              <CardContent className="p-8">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <Star className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-xl">Better Reviews, Happier Guests</h3>
                  <p className="text-muted-foreground">
                    Hotels that offer reliable airport transfers see higher guest satisfaction 
                    scores. Make transportation one less thing for your guests to worry about.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-16 lg:py-24 bg-primary text-primary-foreground scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                Start Offering Premium Transportation
              </h2>
              <p className="text-primary-foreground/80">
                Contact us to set up your hotel partnership. We&apos;ll provide co-branded 
                materials, train your concierge team, and have you up and running quickly.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5" />
                  <span>Quick setup process</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5" />
                  <span>Co-branded materials provided</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5" />
                  <span>Concierge training included</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5" />
                  <span>Competitive commission structure</span>
                </div>
              </div>
            </div>

            <Card className="bg-primary-foreground text-foreground">
              <CardContent className="p-8">
                <h3 className="font-semibold text-xl mb-6">Contact Our Partnership Team</h3>
                <div className="space-y-4">
                  <Button className="w-full" size="lg" asChild>
                    <a href={companyInfo.contact.phoneTel} className="flex items-center justify-center gap-2">
                      <Phone className="h-5 w-5" />
                      Call {companyInfo.contact.phone}
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" size="lg" asChild>
                    <a href="mailto:hotels@direct-transit.com">
                      Email hotels@direct-transit.com
                    </a>
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    Or <Link href="/partners" className="text-primary underline">view all partnership options</Link>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
