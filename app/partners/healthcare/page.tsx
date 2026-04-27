import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Phone,
  CheckCircle,
  Calendar,
  CreditCard,
  Users,
  Shield,
  Clock,
  FileText,
  ArrowRight,
  ShieldCheck,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"

export const metadata: Metadata = {
  title: "Healthcare Partners | Direct Transit Chicago",
  description: "Block-scheduled transportation for senior centers, clinics, and adult day programs. HIPAA compliant, insurance billing, dedicated scheduling. Backed by 40+ years paratransit expertise.",
}

const benefits = [
  {
    icon: Calendar,
    title: "Block Scheduling",
    description: "Reserve guaranteed weekly pickup slots for your clients. Predictable scheduling that fits your program's needs.",
  },
  {
    icon: CreditCard,
    title: "Flexible Billing",
    description: "Special billing arrangements for organizations. Invoice billing, insurance coordination when applicable.",
  },
  {
    icon: Users,
    title: "Dedicated Account Manager",
    description: "A single point of contact who knows your organization and can handle scheduling changes quickly.",
  },
  {
    icon: Shield,
    title: "Certified Drivers",
    description: "All drivers trained in senior care, defensive driving, and mobility assistance.",
  },
  {
    icon: Clock,
    title: "Reliable On-Time Service",
    description: "99% on-time performance. Your clients arrive when they need to, every time.",
  },
  {
    icon: FileText,
    title: "Documentation Support",
    description: "Detailed trip logs and documentation for compliance and reporting requirements.",
  },
]

const partnerTypes = [
  {
    title: "Senior Centers",
    description: "Scheduled transport for daily programs, activities, and outings.",
    examples: ["Adult day programs", "Community centers", "Assisted living facilities"],
  },
  {
    title: "Medical Clinics",
    description: "Reliable transport for patients to recurring appointments.",
    examples: ["Dialysis centers", "Physical therapy", "Specialty clinics"],
  },
  {
    title: "Therapy Centers",
    description: "Transportation for therapy sessions and rehabilitation programs.",
    examples: ["Outpatient rehab", "Mental health services", "Speech therapy"],
  },
  {
    title: "Social Services",
    description: "Transport support for case management and social programs.",
    examples: ["Case management agencies", "Veterans services", "Disability programs"],
  },
]

const process = [
  {
    step: "1",
    title: "Discovery Call",
    description: "We learn about your organization's transportation needs, volume, and scheduling requirements.",
  },
  {
    step: "2",
    title: "Custom Proposal",
    description: "We create a tailored partnership plan with pricing, scheduling options, and service terms.",
  },
  {
    step: "3",
    title: "Onboarding",
    description: "Meet your account manager, set up billing, and schedule your first block of rides.",
  },
  {
    step: "4",
    title: "Ongoing Support",
    description: "Regular check-ins, easy scheduling adjustments, and priority support whenever you need it.",
  },
]

export default function HealthcarePartnersPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                Healthcare Partnerships
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-secondary">
                Transportation for Healthcare Organizations
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Block-scheduled pickup packages for senior centers, adult day programs, clinics,
                and therapy centers. Guaranteed weekly slots, special billing, and insurance
                coordination create predictable revenue and reduce scheduling gaps. HIPAA compliant operations. Backed by industry veterans Stanley & Pamela Rakestraw with 40+ years of paratransit expertise.
              </p>
              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  HIPAA Compliant
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Shield className="h-4 w-4 text-primary" />
                  Zero safety incidents · {(companyInfo.stats.annualMiles / 1000).toFixed(0)}K+ miles annually
                </span>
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
                    <Building2 className="w-16 h-16 text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Trusted by healthcare organizations across Chicagoland
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Partnership Benefits
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our healthcare partnerships are designed to solve the transportation challenges 
              your organization faces every day.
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

      {/* Partner Types */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Organizations We Serve
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {partnerTypes.map((type) => (
              <Card key={type.title}>
                <CardHeader>
                  <CardTitle className="text-xl">{type.title}</CardTitle>
                  <CardDescription className="text-base">
                    {type.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {type.examples.map((example) => (
                      <Badge key={example} variant="outline">
                        {example}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              How to Become a Partner
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item) => (
              <div key={item.step} className="relative">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold">
                    {item.step}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-16 lg:py-24 bg-primary text-primary-foreground scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                Let&apos;s Discuss Your Transportation Needs
              </h2>
              <p className="text-primary-foreground/80">
                Contact us for a no-obligation conversation about how we can support your 
                organization&apos;s transportation requirements. We&apos;ll create a custom proposal 
                tailored to your needs.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5" />
                  <span>Free consultation</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5" />
                  <span>Custom pricing based on volume</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5" />
                  <span>Flexible contract terms</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5" />
                  <span>Trial period available</span>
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
                    <a href="mailto:partners@direct-transit.com">
                      Email partners@direct-transit.com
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
