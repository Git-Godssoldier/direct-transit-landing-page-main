import Link from "next/link"
import Image from "next/image"
import { HeroBookingWidget } from "@/components/booking/hero-booking-widget"
import {
  Phone,
  ArrowRight,
  Star,
  Stethoscope,
  Heart,
  Plane,
  Users,
  CheckCircle,
  Calendar,
  Play,
  Award,
  Shield,
  ShieldCheck,
  GraduationCap,
} from "lucide-react"
import { getPopularDestinations } from "@/lib/locations"
import { PopularDestinationCard } from "@/components/destinations/popular-destination-card"
import { companyInfo } from "@/lib/company-info"
import { getTestimonialById } from "@/lib/testimonials"

export default function HomePage() {
  const testimonial = getTestimonialById("general-best")
  const popularDestinations = getPopularDestinations()

  return (
    <>
      {/* Hero - Full bleed image like Rooda */}
      <section className="relative min-h-screen">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-driver.jpg"
            alt="Professional driver ready to assist"
            fill
            className="object-cover"
            priority
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-linear-to-r from-secondary/90 via-secondary/70 to-transparent" />
        </div>

        {/* Content - z-10 above overlay; HeroBookingWidget has z-20 so it and its dropdown are on top */}
        <div className="relative z-10 container mx-auto px-6 pt-32 pb-20 min-h-screen flex items-center">
          <div className="w-full">
            <div className="max-w-3xl mb-10 relative">
              <h1 className="font-display text-6xl sm:text-7xl md:text-8xl uppercase leading-[0.9] text-white mb-6 tracking-tight">
                Taking Transportation<br />
                <span className="text-primary">in a New</span><br />
                Direction
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-md leading-relaxed mb-8">
                Chicago&apos;s trusted medical and senior transportation service. Certified drivers, door-through-door care. Same-day service available.
              </p>

              {/* Watch Reel CTA */}
              <Link 
                href="/first-ride" 
                className="group inline-flex items-center gap-4 text-white hover:text-primary transition-colors"
              >
                <div className="w-16 h-16 rounded-full border-2 border-white/30 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                  <Play className="h-6 w-6 fill-white group-hover:fill-primary" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium uppercase tracking-widest opacity-60">Watch Reel</div>
                  <div className="text-lg font-semibold uppercase font-display">How it works</div>
                </div>
              </Link>
            </div>
            
            {/* Hero Booking Widget */}
            <HeroBookingWidget />

            {/* Phone CTA for accessibility */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={companyInfo.contact.phoneTel}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 border-white/30 text-white text-base font-medium hover:bg-white/10 transition-colors"
              >
                <Phone className="h-5 w-5" />
                Prefer to call? {companyInfo.contact.phone}
              </a>
              <span className="inline-flex items-center gap-2 text-white/80 text-sm">
                <Award className="h-4 w-4" /> MBE Certified
                <ShieldCheck className="h-4 w-4 ml-2" /> Illinois Impact
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Passenger Destinations - Tripoo style */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                Where We Go
              </span>
              <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary leading-none">
                Popular Passenger<br />Destinations
              </h2>
            </div>
            <Link 
              href="/locations" 
              className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm hover:gap-3 transition-all"
            >
              See all service areas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar -mx-6 px-6">
            {popularDestinations.map((location, i) => (
              <div key={location.slug} className="snap-start first:pl-0 last:pr-6">
                <PopularDestinationCard location={location} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid - Like Muneef */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Our Services
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              What Can We Do<br />For You?
            </h2>
          </div>

          {/* Service type tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Link href="/services/medical" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium">
              <Stethoscope className="h-5 w-5" />
              Medical Trips
            </Link>
            <Link href="/services/senior" className="inline-flex items-center gap-2 px-6 py-3 bg-muted text-muted-foreground rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
              <Heart className="h-5 w-5" />
              Senior Care
            </Link>
            <Link href="/services/school" className="inline-flex items-center gap-2 px-6 py-3 bg-muted text-muted-foreground rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
              <GraduationCap className="h-5 w-5" />
              School & Youth
            </Link>
            <Link href="/services/airport" className="inline-flex items-center gap-2 px-6 py-3 bg-muted text-muted-foreground rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
              <Plane className="h-5 w-5" />
              Airport
            </Link>
            <Link href="/services/events" className="inline-flex items-center gap-2 px-6 py-3 bg-muted text-muted-foreground rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
              <Users className="h-5 w-5" />
              Groups
            </Link>
          </div>

          {/* Services split view */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-4/3 rounded-3xl overflow-hidden">
              <Image
                src="/images/hero-driver-senior.jpg"
                alt="Driver assisting senior"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              {[
                { icon: Calendar, title: "Same-Day Booking", desc: "Book a ride in seconds. No waiting, no hassle." },
                { icon: Shield, title: "Verified Drivers", desc: "Ride confidently with certified, background-checked professionals." },
                { icon: Heart, title: "Door-Through-Door", desc: "We assist from inside your home to inside the facility." },
                { icon: CheckCircle, title: "Insurance Friendly", desc: "We work with Medicare, Medicaid, and private insurance." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-muted transition-colors">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-secondary mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Numbered steps like inspiration */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              How It Works
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Book In 3 Easy Steps
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Request a Ride", desc: "Book online or call us. Tell us where and when you need to go." },
              { num: "02", title: "Get Matched", desc: "We assign a certified driver who knows your route and needs." },
              { num: "03", title: "Ride & Relax", desc: "Your driver handles everything from pickup to drop-off." },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-7xl text-primary mb-4">{step.num}</div>
                <h3 className="font-display text-2xl uppercase text-secondary mb-3">{step.title}</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 bg-secondary text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
            <div>
              <div className="font-display text-5xl md:text-6xl text-primary mb-2">{companyInfo.founded}</div>
              <p className="text-white/70 text-sm uppercase tracking-wider">Founded</p>
            </div>
            <div>
              <div className="font-display text-5xl md:text-6xl text-primary mb-2">{companyInfo.stats.serviceRadiusMiles}mi</div>
              <p className="text-white/70 text-sm uppercase tracking-wider">Service Radius</p>
            </div>
            <div>
              <div className="font-display text-5xl md:text-6xl text-primary mb-2">{companyInfo.stats.availability}</div>
              <p className="text-white/70 text-sm uppercase tracking-wider">Availability</p>
            </div>
            <div>
              <div className="font-display text-5xl md:text-6xl text-primary mb-2">{companyInfo.stats.rating}</div>
              <p className="text-white/70 text-sm uppercase tracking-wider">Google Rating</p>
            </div>
            <div>
              <div className="font-display text-5xl md:text-6xl text-primary mb-2">{(companyInfo.stats.annualMiles / 1000).toFixed(0)}K+</div>
              <p className="text-white/70 text-sm uppercase tracking-wider">Miles Annually</p>
            </div>
            <div>
              <div className="font-display text-5xl md:text-6xl text-primary mb-2">{companyInfo.stats.fleetSize}</div>
              <p className="text-white/70 text-sm uppercase tracking-wider">ADA Vehicles</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center">
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(testimonial?.stars ?? 5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-primary text-primary" />
              ))}
            </div>
            <blockquote className="text-2xl md:text-3xl text-secondary leading-relaxed mb-8">
              &ldquo;{testimonial?.quote ?? "Direct Transit is THE BEST! Their whole team is friendly, responsive and reliable. I trust them with my family's and my client's transportation needs."}&rdquo;
            </blockquote>
            <div>
              <p className="font-semibold text-secondary">Verified Customer</p>
              <p className="text-muted-foreground text-sm">Direct Transit passenger</p>
            </div>
            <a
              href="https://www.google.com/search?q=google+review+direct+transit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Star className="h-5 w-5 fill-primary" />
              See our Google Reviews
            </a>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Coverage
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Serving All Chicagoland
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
              100-mile radius coverage including all major suburbs and medical centers.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {["Chicago", "Naperville", "Oak Park", "Evanston", "Schaumburg", "Aurora", "Joliet", "Arlington Heights", "Skokie", "Orland Park", "Waukegan", "+ 40 more"].map((area, i) => (
              <Link
                key={i}
                href={area.includes("+") ? "/locations" : `/locations/${area.toLowerCase().replace(' ', '-')}`}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  area.includes("+") 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-white border border-border hover:border-primary hover:text-primary"
                }`}
              >
                {area}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl uppercase text-primary-foreground mb-6">
            Ready to Ride?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-xl mx-auto">
            First-time riders get 25% off with code FIRST25.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/book" 
              className="group inline-flex items-center bg-secondary text-white pl-8 pr-2 py-2 rounded-full text-lg font-semibold hover:bg-secondary/90 transition-colors"
            >
              Book Online Now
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
