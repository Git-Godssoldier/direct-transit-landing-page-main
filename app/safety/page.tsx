import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Shield,
  CheckCircle,
  Phone,
  Car,
  Sparkles,
  ClipboardCheck,
  UserCheck,
  Heart,
  AlertTriangle,
  Eye,
  Wrench,
  FileCheck,
  ArrowRight,
  Award,
  ShieldCheck,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"

export const metadata: Metadata = {
  title: "Safety Protocols | Direct Transit Chicago",
  description:
    "Our commitment to passenger safety: zero safety incidents record, HIPAA compliant, daily vehicle inspections, certified drivers. Backed by 40+ years paratransit expertise.",
}

const safetyPillars = [
  {
    icon: UserCheck,
    title: "Driver Screening",
    description:
      "Every driver undergoes comprehensive background checks, driving record verification, and in-person interviews before joining our team.",
  },
  {
    icon: Car,
    title: "Vehicle Standards",
    description:
      "Our fleet meets strict safety standards with regular maintenance, daily inspections, and modern safety features in every vehicle.",
  },
  {
    icon: Sparkles,
    title: "Sanitization",
    description:
      "Vehicles are thoroughly sanitized between each ride with hospital-grade disinfectants. High-touch surfaces receive extra attention.",
  },
  {
    icon: Heart,
    title: "Passenger Care",
    description:
      "Drivers are trained in senior care, mobility assistance, and emergency response to ensure every passenger feels safe and supported.",
  },
]

const dailyChecklist = [
  { item: "Exterior inspection for damage or issues", category: "Vehicle" },
  { item: "Tire pressure and tread depth check", category: "Vehicle" },
  { item: "Brake system functionality test", category: "Vehicle" },
  { item: "Lights and signals verification", category: "Vehicle" },
  { item: "Interior sanitization with hospital-grade disinfectant", category: "Cleanliness" },
  { item: "Seat belts and safety equipment inspection", category: "Safety" },
  { item: "First aid kit inventory and expiration check", category: "Safety" },
  { item: "Wheelchair ramp/lift functionality test", category: "Accessibility" },
  { item: "Climate control system check", category: "Comfort" },
  { item: "GPS and communication systems test", category: "Technology" },
]

const driverRequirements = [
  "Valid Illinois commercial driver's license",
  "Minimum 3 years professional driving experience",
  "Clean driving record (no major violations)",
  "FBI-level background check clearance",
  "Defensive driving certification",
  "Senior care and mobility assistance training",
  "First Aid and CPR certification",
  "Annual recertification and refresher training",
]

const emergencyProtocols = [
  {
    title: "Medical Emergency",
    description: "Drivers are trained to call 911 immediately, provide first aid if safe to do so, and stay with the passenger until help arrives.",
    icon: AlertTriangle,
  },
  {
    title: "Vehicle Breakdown",
    description: "Backup vehicles are dispatched immediately. Passengers are never left stranded - we stay with you until help arrives.",
    icon: Wrench,
  },
  {
    title: "Real-Time Monitoring",
    description: "Our dispatch team monitors all active rides via GPS. We can respond quickly to any situation or route deviation.",
    icon: Eye,
  },
]

export default function SafetyPage() {
  return (
    <>
      {/* Hero - Full bleed image */}
      <section className="relative min-h-screen">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-driver.jpg"
            alt="Direct Transit vehicle and driver ensuring safe transportation"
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
              Your Safety is Our Priority
            </span>
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl uppercase leading-[0.9] text-white mb-6 tracking-tight">
              Commitment<br />
              <span className="text-primary">to Safety</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-4 max-w-md leading-relaxed">
              At Direct Transit, safety is not just a policy - it is the foundation of everything we do.
              From driver screening to daily vehicle checks, we go above and beyond to protect our passengers.
            </p>
            <p className="text-base text-white/70 max-w-md leading-relaxed mb-4">
              Direct Transit is fully licensed and insured to provide non-emergency medical transportation throughout Illinois. We maintain a zero safety incidents record and are HIPAA compliant.
            </p>
            <p className="text-base text-white/60 max-w-md leading-relaxed mb-10">
              Backed by industry veterans with 40+ years of paratransit expertise.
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

      {/* Certifications & Record */}
      <section className="py-8 bg-muted/50 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-5 py-2.5 text-sm font-medium shadow-sm">
              <Shield className="h-4 w-4 text-primary" />
              Zero Safety Incidents Record
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-5 py-2.5 text-sm font-medium shadow-sm">
              <ShieldCheck className="h-4 w-4 text-primary" />
              HIPAA Compliant
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-5 py-2.5 text-sm font-medium shadow-sm">
              <Award className="h-4 w-4 text-primary" />
              MBE Certified
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-5 py-2.5 text-sm font-medium shadow-sm">
              <Award className="h-4 w-4 text-primary" />
              Illinois Impact Certified
            </span>
          </div>
        </div>
      </section>

      {/* Safety Pillars */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Our Approach
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Safety Pillars
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {safetyPillars.map((pillar) => (
              <Card key={pillar.title} className="text-center">
                <CardContent className="pt-6 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                    <pillar.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-semibold text-lg">{pillar.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Drivers Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full">
                <UserCheck className="h-3 w-3 inline mr-1" />
                Expert Drivers
              </span>
              <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                Rigorous Driver<br />Standards
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our drivers are more than just chauffeurs - they are trained professionals who understand
                the unique needs of seniors and medical transport passengers. Every driver must meet our
                strict requirements:
              </p>
              <ul className="space-y-3">
                {driverRequirements.map((requirement) => (
                  <li key={requirement} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{requirement}</span>
                  </li>
                ))}
              </ul>
              <Link 
                href="/drivers" 
                className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
              >
                Meet Our Drivers
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-48 rounded-xl overflow-hidden">
                  <Image
                    src="/images/driver-marcus.jpg"
                    alt="Driver Marcus"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-48 rounded-xl overflow-hidden mt-8">
                  <Image
                    src="/images/driver-patricia.jpg"
                    alt="Driver Patricia"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-48 rounded-xl overflow-hidden -mt-4">
                  <Image
                    src="/images/driver-david.jpg"
                    alt="Driver David"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-48 rounded-xl overflow-hidden mt-4">
                  <Image
                    src="/images/driver-elena.jpg"
                    alt="Driver Elena"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Safety Checklist */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                <ClipboardCheck className="h-3 w-3 inline mr-1" />
                Daily Protocol
              </span>
              <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                Safety Checklist
              </h2>
              <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
                Every vehicle completes this comprehensive safety checklist before starting daily operations.
                No vehicle goes on the road until every item is verified.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCheck className="h-5 w-5 text-primary" />
                  Pre-Trip Inspection Checklist
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {dailyChecklist.map((check) => (
                    <div
                      key={check.item}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                    >
                      <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">{check.item}</p>
                        <p className="text-xs text-muted-foreground">{check.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Emergency Protocols */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                Preparedness
              </span>
              <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                Emergency Response
              </h2>
              <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
                We are prepared for any situation with clear protocols and trained staff.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {emergencyProtocols.map((protocol) => (
                <Card key={protocol.title}>
                  <CardContent className="pt-6 space-y-4">
                    <div className="w-12 h-12 rounded-lg bg-destructive/10 text-destructive flex items-center justify-center">
                      <protocol.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold">{protocol.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {protocol.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl uppercase text-primary-foreground mb-6">
            Ride with<br />Confidence
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-xl mx-auto">
            Experience the peace of mind that comes with choosing a transportation service that
            puts your safety first. Book your ride today.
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
