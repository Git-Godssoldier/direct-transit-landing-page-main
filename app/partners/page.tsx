import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Building2,
  Hotel,
  Users,
  ArrowRight,
  Phone,
  CheckCircle,
  Handshake,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"

export const metadata: Metadata = {
  title: "Partner With Us | Direct Transit Chicago",
  description: "Partner with Direct Transit for reliable senior and medical transportation. Programs for healthcare providers, hotels, and referral partners.",
}

const partnerTypes = [
  {
    icon: Building2,
    title: "Healthcare Partners",
    subtitle: "Senior Centers, Clinics, Adult Day Programs",
    description: "Block-scheduled pickup packages for recurring transport needs. Special billing that accepts insurance when applicable.",
    benefits: [
      "Guaranteed weekly pickup slots",
      "Predictable scheduling & billing",
      "Insurance billing support",
      "Dedicated account manager",
      "Priority service for your clients",
    ],
    cta: "Learn About Healthcare Partnerships",
    href: "/partners/healthcare",
  },
  {
    icon: Hotel,
    title: "Hospitality Partners",
    subtitle: "Hotels & Concierge Services",
    description: "Airport concierge partnership where hotels call Direct Transit for senior or medical guest pickups.",
    benefits: [
      "Better guest experiences",
      "Commission structure available",
      "Priority pickup windows",
      "Co-branded materials for desks",
      "Dedicated booking line",
    ],
    cta: "Learn About Hotel Partnerships",
    href: "/partners/hospitality",
  },
  {
    icon: Users,
    title: "Referral Partners",
    subtitle: "Family Members, Case Managers, Schedulers",
    description: "Earn rewards for referring families, case managers, or clinic schedulers to Direct Transit.",
    benefits: [
      "Credits or gift card rewards",
      "Easy referral tracking",
      "Printable referral cards",
      "Marketing materials provided",
      "No limit on referrals",
    ],
    cta: "Join Referral Program",
    href: "/referral",
  },
]

const stats = [
  { label: "Founded", value: "2022" },
  { label: "Service Radius", value: "100mi" },
  { label: "Availability", value: "24/7" },
  { label: "Google Rating", value: "4.9" },
]

export default function PartnersPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Partnership Programs
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-secondary">
              Partner With Direct Transit
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We work with healthcare providers, hotels, and referral partners to provide 
              reliable transportation solutions. Create predictable revenue, improve client 
              experiences, and earn rewards.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="#partnership-options">View Partnership Options</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={companyInfo.contact.phoneTel} className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  {companyInfo.contact.phone}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section id="partnership-options" className="py-16 lg:py-24 bg-background scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Partnership Opportunities
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose the partnership type that fits your organization&apos;s needs.
            </p>
          </div>

          <div className="space-y-8">
            {partnerTypes.map((partner) => (
              <Card key={partner.title} className="overflow-hidden">
                <div className="grid md:grid-cols-3">
                  <CardHeader className="md:col-span-1 bg-muted/30">
                    <div className="space-y-4">
                      <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit">
                        <partner.icon className="h-8 w-8" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{partner.title}</CardTitle>
                        <CardDescription className="text-base mt-1">
                          {partner.subtitle}
                        </CardDescription>
                      </div>
                      <p className="text-muted-foreground">
                        {partner.description}
                      </p>
                    </div>
                  </CardHeader>
                  <CardContent className="md:col-span-2 p-6 md:p-8">
                    <div className="h-full flex flex-col justify-between">
                      <div>
                        <h4 className="font-semibold mb-4">Partner Benefits</h4>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {partner.benefits.map((benefit) => (
                            <div key={benefit} className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                              <span className="text-sm">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-6">
                        <Button asChild>
                          <Link href={partner.href} className="flex items-center gap-2">
                            {partner.cta}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
                Why Organizations Partner With Us
              </h2>
              <p className="text-muted-foreground text-lg">
                Direct Transit brings reliability, professionalism, and genuine care to every partnership. 
                Our partners trust us because we deliver consistent results.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Handshake className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Reliable Service</h4>
                    <p className="text-sm text-muted-foreground">
                      99% on-time performance. We show up when we say we will.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Handshake className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Certified Staff</h4>
                    <p className="text-sm text-muted-foreground">
                      All drivers trained in senior care and defensive driving.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Handshake className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Flexible Billing</h4>
                    <p className="text-sm text-muted-foreground">
                      Invoice billing, insurance coordination, and multiple payment options.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Handshake className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Dedicated Support</h4>
                    <p className="text-sm text-muted-foreground">
                      Account manager and priority support for all partner organizations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-card">
              <CardContent className="p-8">
                <h3 className="font-display text-2xl uppercase text-secondary mb-6">Ready to Partner?</h3>
                <p className="text-muted-foreground mb-6">
                  Contact us to discuss how we can work together. We&apos;ll create a custom 
                  partnership plan that fits your organization&apos;s needs.
                </p>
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
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
