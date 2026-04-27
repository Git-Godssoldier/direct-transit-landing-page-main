import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Award,
  Clock,
  Phone,
  CheckCircle,
  Star,
  Quote,
  Heart,
  GraduationCap,
  ArrowRight,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"
import { getTestimonialById, type Testimonial } from "@/lib/testimonials"

export const metadata: Metadata = {
  title: "Our Drivers | Direct Transit Chicago",
  description:
    "Meet the certified, caring professionals behind Direct Transit. Average experience exceeding 25 years. Background-checked, trained in senior care, defensive driving, and first aid.",
}

const drivers = [
  {
    name: "Marcus Johnson",
    image: "/images/driver-marcus.jpg",
    role: "Lead Driver",
    experience: "12 years in medical transport",
    bio: "A founding team member since 2022, Marcus brings 12 years of medical transport experience. His calm demeanor and attention to detail make him a favorite among our senior passengers.",
    certifications: ["Defensive Driving", "Senior Care Certified", "First Aid & CPR"],
    specialties: ["Medical appointments", "Dialysis transport"],
  },
  {
    name: "Patricia Williams",
    image: "/images/driver-patricia.jpg",
    role: "Senior Care Specialist",
    experience: "8 years in senior care",
    bio: "Patricia brings warmth and patience to every ride. With 8 years in senior care and a background as a home health aide, she has unique insight into the needs of our passengers.",
    certifications: ["Defensive Driving", "Wheelchair Assistance", "CPR Certified"],
    specialties: ["Mobility assistance", "Hospital discharges"],
  },
  {
    name: "David Chen",
    image: "/images/driver-david.jpg",
    role: "Airport Services Lead",
    experience: "10 years professional driving",
    bio: "David brings a decade of professional driving experience to Direct Transit. He ensures every airport pickup is smooth and stress-free, monitoring flights and communicating proactively so you never have to wait.",
    certifications: ["Defensive Driving", "Professional Chauffeur"],
    specialties: ["Airport transfers", "Hotel pickups"],
  },
  {
    name: "Elena Rodriguez",
    image: "/images/driver-elena.jpg",
    role: "Medical Transport Specialist",
    experience: "6 years in medical transport",
    bio: "Elena is bilingual (English/Spanish) and brings 6 years of medical transport experience. Her nursing background helps her assist patients with care and understanding.",
    certifications: ["Defensive Driving", "Senior Care", "First Aid & CPR"],
    specialties: ["Bilingual service", "Medical facilities"],
  },
  {
    name: "Robert Thompson",
    image: "/images/driver-robert.jpg",
    role: "Senior Driver",
    experience: "15 years professional driving",
    bio: "Robert brings the most industry experience to our team—15 years of professional driving. His gentle patience and reliability make him especially popular with our regular passengers.",
    certifications: ["Defensive Driving", "Senior Care Certified", "Wheelchair Assistance"],
    specialties: ["Long-distance trips", "Regular scheduling"],
  },
]

const certifications = [
  {
    name: "Defensive Driving",
    description: "All drivers complete advanced defensive driving courses and refresher training annually.",
    icon: Shield,
  },
  {
    name: "Senior Care Training",
    description: "Specialized training in assisting elderly passengers with mobility, communication, and comfort.",
    icon: Heart,
  },
  {
    name: "First Aid & CPR",
    description: "Every driver is certified in First Aid and CPR with bi-annual recertification.",
    icon: Award,
  },
  {
    name: "Background Checked",
    description: "Comprehensive criminal background checks and driving record verification for all drivers.",
    icon: CheckCircle,
  },
]

export default function DriversPage() {
  const testimonialGeneral = getTestimonialById("general-best")
  const testimonialPro = getTestimonialById("professionalism-chicago")
  const testimonialValue = getTestimonialById("value-recommend")
  const driverTestimonials = [testimonialGeneral, testimonialPro, testimonialValue].filter((t): t is Testimonial => t != null)

  return (
    <>
      {/* Hero - Full bleed image */}
      <section className="relative min-h-screen">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-driver.jpg"
            alt="Professional Direct Transit driver ready to assist passengers"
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
              <Shield className="h-3 w-3 inline mr-1" />
              Vetted & Certified Professionals
            </span>
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl uppercase leading-[0.9] text-white mb-6 tracking-tight">
              Meet Our<br />
              <span className="text-primary">Drivers</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-md leading-relaxed">
              Every member of our team is carefully selected, rigorously trained, and committed to
              providing safe, dignified transportation for you and your loved ones.
            </p>
            
            {/* Pill CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Link 
                href="/book" 
                className="group inline-flex items-center bg-white text-secondary pl-8 pr-2 py-2 rounded-full text-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Book Your Ride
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

      {/* Certifications Bar */}
      <section className="py-8 bg-muted/50 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert) => (
              <div key={cert.name} className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                  <cert.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{cert.name}</p>
                  <p className="text-xs text-muted-foreground">{cert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Driver Profiles */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Our Team
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Driver Profiles
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
              Average driver experience exceeding 25 years. Many of our drivers are requested by name by regular clients. Get to know the professionals who will be serving you.
            </p>
          </div>

          <div className="grid gap-6 max-w-4xl mx-auto">
            {drivers.map((driver, index) => (
              <Card key={driver.name} className={index % 2 === 1 ? "md:flex-row-reverse" : ""}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="shrink-0">
                      <div className="relative w-32 h-32 rounded-xl overflow-hidden border-4 border-primary/20">
                        <Image
                          src={driver.image || "/placeholder.svg"}
                          alt={`${driver.name}, ${driver.role}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-xl font-semibold">{driver.name}</h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>{driver.role}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {driver.experience}
                          </span>
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{driver.bio}</p>
                      <div className="flex flex-wrap gap-2">
                        {driver.certifications.map((cert) => (
                          <Badge key={cert} variant="secondary" className="text-xs">
                            <GraduationCap className="h-3 w-3 mr-1" />
                            {cert}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {driver.specialties.map((specialty) => (
                          <Badge key={specialty} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              <Star className="h-3 w-3 inline mr-1" />
              Hear from Our Passengers
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              What Families Are Saying
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {driverTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-card">
                <CardContent className="p-6 space-y-4">
                  <Quote className="h-8 w-8 text-primary/30" />
                  <p className="text-muted-foreground leading-relaxed italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-1 text-primary">
                    {Array.from({ length: testimonial.stars ?? 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <div>
                    <p className="font-semibold">Verified Customer</p>
                    <p className="text-sm text-muted-foreground">Direct Transit passenger</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl uppercase text-primary-foreground mb-6">
            Experience the<br />Difference
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-xl mx-auto">
            Our drivers are ready to provide safe, caring transportation for you or your loved ones.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/book" 
              className="group inline-flex items-center bg-secondary text-white pl-8 pr-2 py-2 rounded-full text-lg font-semibold hover:bg-secondary/90 transition-colors"
            >
              Book Your Ride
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
