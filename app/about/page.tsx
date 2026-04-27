import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Award,
  ShieldCheck,
  Phone,
  ArrowRight,
  MapPin,
  Users,
  Target,
  Heart,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"

export const metadata: Metadata = {
  title: "About Us | Direct Transit Chicago",
  description:
    "Direct Transit, LLC is a certified MBE and Illinois Impact NEMT and paratransit provider. Founded in 2022 in Chicago. Leadership, mission, and certifications.",
}

const stats = [
  { label: "Founded", value: String(companyInfo.founded) },
  { label: "Fleet", value: `${companyInfo.stats.fleetSize} ADA-compliant vehicles` },
  { label: "Annual miles", value: `${(companyInfo.stats.annualMiles / 1000).toLocaleString()}K+` },
  { label: "Rating", value: `${companyInfo.stats.rating} stars` },
  { label: "Service radius", value: `${companyInfo.stats.serviceRadiusMiles} miles` },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-driver.jpg"
            alt="Direct Transit professional driver"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-6 pt-32 pb-20 min-h-screen flex items-center">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Chicago Headquarters · Founded {companyInfo.founded}
            </span>
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl uppercase leading-[0.9] text-white mb-6 tracking-tight">
              Taking Transportation
              <br />
              <span className="text-primary">in a New Direction</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-md leading-relaxed">
              {companyInfo.mission}
            </p>
            <div className="flex flex-wrap gap-4">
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

      {/* Stats Bar */}
      <section className="py-8 bg-muted/50 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-2xl md:text-3xl text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            Our Story
          </span>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary mb-6">
            Trust, Reliability, Professionalism
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            {companyInfo.name} is a specialized non-emergency medical transportation (NEMT) and
            paratransit provider headquartered in Chicago. As a certified Minority Business
            Enterprise (MBE) and Illinois Impact Certified company, we have built a strong
            foundation in the Midwest while developing capabilities for national expansion. We
            combine decades of industry expertise with cutting-edge technology to deliver safe,
            reliable, and accessible mobility solutions.
          </p>
          <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border">
            <Target className="h-6 w-6 text-primary shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold mb-2">Our Vision</h3>
              <p className="text-muted-foreground">{companyInfo.vision}</p>
            </div>
          </div>
          <p className="text-muted-foreground mt-6">
            Our core values — {companyInfo.coreValues.join(", ")} — guide every aspect of our
            operations, from driver training to customer service delivery.
          </p>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Leadership
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Our Team
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
              Experienced leaders dedicated to safe, professional transportation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {companyInfo.leadership.map((person) => (
              <Card key={person.name}>
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{person.name}</CardTitle>
                      <p className="text-sm text-muted-foreground font-normal">{person.role}</p>
                    </div>
                  </div>
                </CardHeader>
                {person.bio ? (
                  <CardContent className="pt-0">
                    <p className="text-muted-foreground text-sm leading-relaxed">{person.bio}</p>
                  </CardContent>
                ) : null}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl uppercase text-secondary mb-6">
            Industry Advisory & Support
          </h2>
          <p className="text-muted-foreground mb-8">
            Backed by industry veterans who bring decades of paratransit expertise and national
            operational knowledge.
          </p>
          {companyInfo.advisory.map((advisor) => (
            <Card key={advisor.name}>
              <CardHeader>
                <CardTitle className="text-lg">{advisor.name}</CardTitle>
                <p className="text-sm text-muted-foreground font-normal">{advisor.role}</p>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground text-sm leading-relaxed">{advisor.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Recognized & Compliant
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Certifications & Recognition
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
            {companyInfo.certifications.map((cert) => (
              <span
                key={cert}
                className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-5 py-2.5 text-sm font-medium shadow-sm"
              >
                {cert.includes("MBE") ? (
                  <Award className="h-4 w-4 text-primary" />
                ) : cert.includes("HIPAA") ? (
                  <ShieldCheck className="h-4 w-4 text-primary" />
                ) : (
                  <Heart className="h-4 w-4 text-primary" />
                )}
                {cert}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-display text-4xl md:text-5xl uppercase mb-4">
            Ready to Ride?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
            Book your ride or get in touch. We&apos;re available {companyInfo.stats.availability}.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              Book a Ride
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href={companyInfo.contact.phoneTel}
              className="inline-flex items-center gap-2 border-2 border-primary-foreground/30 px-8 py-4 rounded-full font-medium hover:bg-primary-foreground/10 transition-colors"
            >
              <Phone className="h-5 w-5" />
              {companyInfo.contact.phone}
            </a>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-primary-foreground/80">
            <a href={`mailto:${companyInfo.contact.email}`} className="hover:underline flex items-center gap-2">
              {companyInfo.contact.email}
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {companyInfo.headquarters.full}
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
