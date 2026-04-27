import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Phone,
  Shield,
  Heart,
  Users,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Accessibility,
  HandHeart,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"

export const metadata: Metadata = {
  title: "Senior Transportation | Direct Transit Chicago",
  description: "Caring senior transportation in Chicago. Family-like treatment, certified staff, wheelchair assistance. Dignity and comfort. Available 24/7.",
  keywords: "senior transportation Chicago, elderly transport, wheelchair transport Chicago, senior care transport",
}

const features = [
  {
    icon: HandHeart,
    title: "Certified Senior Care",
    description: "All staff are certified in handling and transporting seniors. We understand the unique needs of elderly passengers.",
  },
  {
    icon: Heart,
    title: "Family-Like Treatment Philosophy",
    description: "We treat your loved ones as our own family. Patient, unhurried service that prioritizes dignity, comfort, and genuine care—earning trust from families across Chicagoland.",
  },
  {
    icon: Accessibility,
    title: "Mobility Assistance",
    description: "Help with walkers, wheelchairs, and mobility aids. Door-to-door escort service included.",
  },
  {
    icon: Clock,
    title: "Patience & Respect",
    description: "No rushing. We take the time needed to ensure your loved one feels comfortable and cared for.",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Background-checked drivers, clean vehicles, and proper safety equipment for secure transport.",
  },
  {
    icon: Users,
    title: "Communication",
    description: "Regular updates to family members. We call before arrival and confirm safe drop-off.",
  },
]

const services = [
  {
    title: "Medical Appointments",
    description: "Regular doctor visits, specialist appointments, therapy sessions, and more.",
  },
  {
    title: "Social Activities",
    description: "Senior center visits, religious services, family gatherings, and community events.",
  },
  {
    title: "Errands & Shopping",
    description: "Grocery runs, pharmacy pickups, banking visits, and other essential errands.",
  },
  {
    title: "Adult Day Programs",
    description: "Regular scheduled transport to and from adult day care and enrichment programs.",
  },
]

const testimonials = [
  {
    quote: "They showed up on time and helped Mom into the building. Finally, a service I can trust.",
    author: "Linda M.",
    location: "Naperville",
  },
  {
    quote: "The driver was so patient with my father. He took his time, helped with the walker, and made sure Dad was comfortable.",
    author: "Susan T.",
    location: "Skokie",
  },
  {
    quote: "We use Direct Transit twice a week for my mother's dialysis. They've never missed a pickup.",
    author: "James R.",
    location: "Chicago",
  },
]

export default function SeniorTransportPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                Senior Transportation Services
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-secondary">
                Caring Transportation for Seniors
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our approach goes beyond transportation—we treat clients like family. Direct Transit staff are certified in senior care protocols and provide compassionate, door-to-door assistance that maintains dignity and comfort. Personalized service you can trust.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <HandHeart className="h-4 w-4 text-primary" />
                  <span>Certified Staff</span>
                </div>
                <div className="flex items-center gap-2">
                  <Accessibility className="h-4 w-4 text-primary" />
                  <span>Mobility Assistance</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>24/7 Available</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/book?service=senior">Book Senior Transport</Link>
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
                  src="/images/senior-transport.png"
                  alt="Driver assisting elderly woman with walker from home"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Trust badge */}
              <div className="absolute -bottom-6 -left-6 md:left-auto md:-right-6 bg-card p-4 rounded-lg shadow-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Certified Staff</p>
                    <p className="text-xs text-muted-foreground">Senior care trained</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Senior Care You Can Trust
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our staff understands the unique needs of elderly passengers and provides compassionate, professional service every time.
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

      {/* Services Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Transportation for Every Need
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Whether it&apos;s a medical appointment, social outing, or daily errands, we&apos;re here to help.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {services.map((service) => (
              <Card key={service.title}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-1">{service.title}</h3>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              What Families Say
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="aspect-4/3 rounded-2xl overflow-hidden relative">
              <Image
                src="/images/driver-assist.png"
                alt="Driver assisting senior woman in wheelchair onto accessible van"
                fill
                className="object-cover"
              />
            </div>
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

      {/* Partner CTA */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <Card className="bg-secondary/50">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                    Senior Centers & Adult Day Programs
                  </h2>
                  <p className="text-muted-foreground">
                    We partner with senior centers, adult day programs, and assisted living facilities 
                    to provide scheduled block pickups. Predictable scheduling, insurance billing support, 
                    and reliable service.
                  </p>
                  <Button variant="outline" asChild>
                    <Link href="/partners/healthcare" className="flex items-center gap-2">
                      Learn About Partnerships
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Guaranteed weekly pickup slots</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Special billing for organizations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Insurance coordination when applicable</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>Dedicated account support</span>
                  </div>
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
              Give Your Loved One the Care They Deserve
            </h2>
            <p className="text-primary-foreground/80">
              Book online or call us to discuss your family&apos;s transportation needs. First-time customers get 25% off their first ride.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/book?service=senior">Book Senior Transport</Link>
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
