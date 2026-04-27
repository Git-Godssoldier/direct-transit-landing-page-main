import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Phone,
  Clock,
  Shield,
  CheckCircle,
  Stethoscope,
  Calendar,
  FileText,
  Heart,
  ArrowRight,
  Star,
  ShieldCheck,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"
import { getTestimonialById } from "@/lib/testimonials"

export const metadata: Metadata = {
  title: "Medical Transportation | Direct Transit Chicago",
  description: "Non-emergency medical transportation in Chicago. Same-day booking, certified drivers, HIPAA compliant, insurance-friendly. Serving Chicagoland 24/7.",
  keywords: "medical transportation Chicago, non-emergency medical transport, NEMT Chicago, doctor appointment transport",
}

const features = [
  {
    icon: Clock,
    title: "Same-Day & Last-Minute Booking",
    description: "Unlike traditional medical transport requiring 48–72 hour advance booking, Direct Transit excels at same-day service and last-minute trip booking when you need it most.",
  },
  {
    icon: Shield,
    title: "Certified Drivers",
    description: "All drivers complete defensive driving certification and follow daily safety protocols.",
  },
  {
    icon: FileText,
    title: "Insurance-Friendly",
    description: "Clear receipts that work with private insurance. We provide all documentation needed for reimbursement.",
  },
  {
    icon: Heart,
    title: "Door-to-Door Care",
    description: "Our drivers escort you from your door to the clinic lobby and back. No rushing, no stress.",
  },
  {
    icon: Calendar,
    title: "Clinic Coordination",
    description: "We coordinate with your healthcare provider to ensure rides fit medical schedules, not the other way around.",
  },
  {
    icon: CheckCircle,
    title: "Reliable Pickups",
    description: "Dependable arrival within your requested window. We call before arrival so you're never left waiting.",
  },
]

const situations = [
  "Dialysis appointments",
  "Chemotherapy sessions",
  "Physical therapy visits",
  "Specialist consultations",
  "Lab work and imaging",
  "Post-surgery follow-ups",
  "Regular check-ups",
  "Hospital discharges",
]

const testimonials = [
  {
    quote: "After three different ride services cancelled on us, Direct Transit came through. They've been our go-to ever since.",
    author: "Robert K.",
    location: "Schaumburg",
  },
  {
    quote: "The driver waited patiently while my father finished his appointment. No rushing, no stress. Worth every penny.",
    author: "Jennifer S.",
    location: "Evanston",
  },
]

export default function MedicalTransportPage() {
  const speedTestimonial = getTestimonialById("speed-fast")

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                Non-Emergency Medical Transport
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-secondary">
                Medical Transportation You Can Count On
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Unlike traditional medical transport requiring 48–72 hour advance booking, Direct Transit excels at same-day service and last-minute trips. Clean, well-maintained vehicles and professional, punctual drivers—exactly when you need them.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Same-day service</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span>Certified Drivers</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  <span>Insurance Accepted</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/book?service=medical">Book Medical Transport</Link>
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
                  src="/images/medical-transport.png"
                  alt="Medical transport staff assisting patient in wheelchair"
                  fill
                  className="object-cover"
                />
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
              Why Families Choose Us for Medical Transport
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We understand the stress of managing medical appointments. Our service is designed to give you peace of mind.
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

      {/* Situations We Handle */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                Medical Appointments We Handle
              </h2>
              <p className="text-muted-foreground text-lg">
                From routine check-ups to specialized treatments, we provide reliable transportation for all non-emergency medical needs.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {situations.map((situation) => (
                  <div key={situation} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-sm">{situation}</span>
                  </div>
                ))}
              </div>
              <Button variant="outline" asChild>
                <Link href="/book?service=medical" className="flex items-center gap-2">
                  Book Your Appointment Ride
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Testimonials */}
            <div className="space-y-6">
              {speedTestimonial && (
                <Card>
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(speedTestimonial.stars ?? 5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-foreground mb-4">&ldquo;{speedTestimonial.quote}&rdquo;</p>
                    <p className="text-sm text-muted-foreground">Verified Direct Transit customer</p>
                  </CardContent>
                </Card>
              )}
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

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Ready to Book Your Medical Transport?
            </h2>
            <p className="text-primary-foreground/80">
              Book online in minutes or call our 24/7 line. First-time customers get 25% off their first ride.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/book?service=medical">Book Online Now</Link>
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
