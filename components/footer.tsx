import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Clock, Printer, ShieldCheck, Award } from "lucide-react"
import { companyInfo } from "@/lib/company-info"

const services = [
  { name: "Medical Transportation", href: "/services/medical" },
  { name: "Senior Transportation", href: "/services/senior" },
  { name: "School & Youth", href: "/services/school" },
  { name: "Private Events", href: "/services/events" },
  { name: "Airport Pickups", href: "/services/airport" },
]

const areas = [
  { name: "Chicago", href: "/locations/chicago" },
  { name: "Naperville", href: "/locations/naperville" },
  { name: "Schaumburg", href: "/locations/schaumburg" },
  { name: "Evanston", href: "/locations/evanston" },
  { name: "Aurora", href: "/locations/aurora" },
  { name: "Joliet", href: "/locations/joliet" },
]

const quickLinks = [
  { name: "Book a Ride", href: "/book" },
  { name: "Pricing & Plans", href: "/pricing" },
  { name: "Member Dashboard", href: "/membership/dashboard" },
  { name: "Our Drivers", href: "/drivers" },
  { name: "For Partners", href: "/partners" },
  { name: "Referral Program", href: "/referral" },
  { name: "First Ride Discount", href: "/first-ride" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="bg-card rounded-lg p-3 inline-block">
              <Image
                src="/images/logo.png"
                alt="Direct Transit, LLC"
                width={160}
                height={54}
                className="h-11 w-auto"
              />
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>{companyInfo.headquarters.full}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 shrink-0" />
                <div>
                  <a href={companyInfo.contact.phoneTel} className="hover:underline font-medium">
                    {companyInfo.contact.phone}
                  </a>
                  <p className="text-primary-foreground/70">{companyInfo.stats.availability}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 shrink-0" />
                <a href={`mailto:${companyInfo.contact.email}`} className="hover:underline">
                  {companyInfo.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Printer className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Fax: {companyInfo.contact.fax}</span>
              </div>
              <div className="mt-4 pt-4 border-t border-primary-foreground/20 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/10 px-2.5 py-1 text-xs font-medium">
                  <Award className="h-3.5 w-3.5" />
                  MBE Certified
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/10 px-2.5 py-1 text-xs font-medium">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Illinois Impact
                </span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.name}>
                  <Link 
                    href={service.href} 
                    className="text-primary-foreground/80 hover:text-primary-foreground hover:underline"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-semibold mb-4">Service Areas</h4>
            <ul className="space-y-2 text-sm">
              {areas.map((area) => (
                <li key={area.name}>
                  <Link 
                    href={area.href} 
                    className="text-primary-foreground/80 hover:text-primary-foreground hover:underline"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  href="/locations" 
                  className="text-primary-foreground/80 hover:text-primary-foreground hover:underline font-medium"
                >
                  View All Areas
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-primary-foreground/80 hover:text-primary-foreground hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-primary-foreground/20">
              <h5 className="font-medium text-sm mb-2">We Accept</h5>
              <p className="text-xs text-primary-foreground/70">
                Private Insurance, Credit/Debit Cards, PayPal, CashApp, GooglePay, Zelle, Cash
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-primary-foreground/70">
            &copy; {new Date().getFullYear()} Direct Transit, LLC. All rights reserved.
          </p>
          <div className="flex gap-6 text-primary-foreground/70">
            <Link href="/privacy" className="hover:text-primary-foreground hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary-foreground hover:underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
