import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Phone,
  Shield,
  MapPin,
  Calendar,
  Users,
  CheckCircle,
  ArrowRight,
  Star,
  GraduationCap,
  MessageCircle,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"
import { getTestimonialsByCategory } from "@/lib/testimonials"

export const metadata: Metadata = {
  title: "School & Youth Transportation | Direct Transit Chicago",
  description:
    "Safe, reliable school pickup and drop-off, homeschool pod field trips, and youth sports transport. Real-time location sharing, dedicated drivers. Trusted by families.",
  keywords:
    "school transportation Chicago, school pickup drop off, homeschool field trips, youth sports transport, child transport",
}

const features = [
  {
    icon: MapPin,
    title: "Real-Time Location Sharing",
    description: "Families can track their child's ride via Google Maps. Peace of mind from pickup to drop-off.",
  },
  {
    icon: Calendar,
    title: "Weekly Scheduling Sheets",
    description: "Organized weekly schedules for consistency. Same drivers, same times—built for busy families.",
  },
  {
    icon: Users,
    title: "Dedicated Drivers",
    description: "Drivers who build relationships with your children. Warm, friendly, and trusted by families for years.",
  },
  {
    icon: MessageCircle,
    title: "Parent Communication",
    description: "Responsive communication and updates. We keep you informed every step of the way.",
  },
  {
    icon: Shield,
    title: "Safe & Reliable",
    description: "Background-checked drivers, clean vehicles, and a track record families depend on.",
  },
  {
    icon: GraduationCap,
    title: "Homeschool Pod Field Trips",
    description: "Monthly field trips for homeschool pods. Teachers and children (e.g., ages 5–8) transported together.",
  },
]

const services = [
  {
    title: "Daily School Pickup & Drop-Off",
    description: "Regular before- and after-school transportation. Reliable, responsive, and organized.",
  },
  {
    title: "Homeschool Pod Field Trips",
    description: "Transport for small homeschool groups (teachers and children) for monthly outings and field trips.",
  },
  {
    title: "Youth Sports Team Transport",
    description: "Get your team to games and practices safely. Groups of 10 or less.",
  },
]

export default function SchoolTransportPage() {
  const testimonials = getTestimonialsByCategory("school")

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                School & Youth Transportation
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-secondary">
                Safe, Reliable School Transportation
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Direct Transit has become the go-to for Chicago-area families needing school pickup and drop-off, homeschool pod field trips, and youth sports transport. We are reliable, responsive, and organized—with real-time location sharing and dedicated drivers who build relationships with your children.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Real-Time Location Sharing</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>Weekly Scheduling</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span>Trusted by Families</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/book?service=school">Book School Transport</Link>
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
                  src="/images/school-driver-1.png"
                  alt="Driver helping wheelchair student board accessible school bus"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-6 -left-6 md:left-auto md:-right-6 bg-card p-4 rounded-lg shadow-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Trusted by Families</p>
                    <p className="text-xs text-muted-foreground">School pickup & field trips</p>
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
              Why Families Choose Direct Transit
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Real-time location sharing, weekly scheduling sheets, and dedicated drivers who treat your children like family.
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
              Daily school runs, homeschool pod field trips, or youth sports—we&apos;re here to help.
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

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((testimonial) => (
              <Card key={testimonial.id}>
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.stars ?? 5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground mb-4">&ldquo;{testimonial.quote}&rdquo;</p>
                  <p className="text-sm text-muted-foreground">Verified Direct Transit family</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Give Your Family Reliable School Transport
            </h2>
            <p className="text-primary-foreground/80">
              Book online or call us to set up weekly pickup/drop-off or a one-time field trip. First-time customers get 25% off with code FIRST25.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/book?service=school">Book School Transport</Link>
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
