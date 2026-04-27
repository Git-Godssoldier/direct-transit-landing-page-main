import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, ArrowRight, Phone, Building2, CheckCircle, Users } from "lucide-react"
import { locations } from "@/lib/locations"
import { companyInfo } from "@/lib/company-info"

export const metadata: Metadata = {
  title: "Service Areas | Senior & Medical Transportation Chicago | Direct Transit",
  description: "Direct Transit serves the greater Chicagoland area within 100 miles. Find senior and medical transportation in Chicago, Naperville, Schaumburg, Evanston, Aurora, Joliet, and 50+ suburbs.",
  keywords: "Chicagoland senior transportation, Chicago medical transport, DuPage County NEMT, Cook County senior rides, Kane County medical transportation, Will County senior transport",
  openGraph: {
    title: "Service Areas | Direct Transit Chicago",
    description: "Professional senior and medical transportation across Chicagoland. 100+ mile coverage area.",
  },
}

const counties = [
  { name: "Cook County", locations: locations.filter(l => l.county === "Cook County") },
  { name: "DuPage County", locations: locations.filter(l => l.county === "DuPage County") },
  { name: "Kane County", locations: locations.filter(l => l.county === "Kane County") },
  { name: "Will County", locations: locations.filter(l => l.county === "Will County") },
  { name: "Lake County", locations: locations.filter(l => l.county === "Lake County") },
]

const additionalAreas = [
  "Skokie", "Des Plaines", "Berwyn", "Tinley Park", "Oak Lawn", 
  "Downers Grove", "Elgin", "Bolingbrook", "Palatine", "Buffalo Grove", 
  "Wheaton", "Mount Prospect", "Elmhurst", "Lombard", "Glenview", 
  "Hoffman Estates", "Park Ridge", "Highland Park", "Northbrook", "Wilmette",
  "Glen Ellyn", "Addison", "Carol Stream", "Bartlett", "Streamwood",
  "Hanover Park", "Bloomingdale", "Roselle", "Glendale Heights", "Villa Park"
]

export default function LocationsPage() {
  return (
    <>
      {/* Hero - Full bleed image */}
      <section className="relative min-h-screen">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-driver-senior.jpg"
            alt="Professional driver providing transportation across Chicagoland"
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
              100+ Mile Coverage
            </span>
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl uppercase leading-[0.9] text-white mb-6 tracking-tight">
              Service<br />
              <span className="text-primary">Areas</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-md leading-relaxed">
              From downtown Chicago to suburban communities across Cook, DuPage, Kane, Will, and Lake counties, 
              our certified drivers provide safe, reliable transportation within 100 miles of Chicago.
            </p>
            
            <ul className="space-y-2 mb-10">
              <li className="flex items-center gap-2 text-white/90">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>12 major service hubs</span>
              </li>
              <li className="flex items-center gap-2 text-white/90">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>50+ hospitals & medical centers served</span>
              </li>
              <li className="flex items-center gap-2 text-white/90">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Same-day service available</span>
              </li>
            </ul>
            
            {/* Pill CTAs */}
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

      {/* Featured Locations */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Coverage
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Featured Service Areas
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
              Click any location for detailed information about hospitals, senior centers, and services in that area.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {locations.map((location) => {
              const extension = location.slug === "orland-park" ? "png" : "jpg"
              return (
                <Link 
                  key={location.slug} 
                  href={`/locations/${location.slug}`}
                  className="group"
                >
                  <Card className="h-full hover:shadow-lg hover:border-primary/20 transition-all overflow-hidden">
                    <div className="relative aspect-video">
                      <Image
                        src={`/images/location-${location.slug}.${extension}`}
                        alt={location.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="font-semibold text-white">{location.name}</h3>
                        <p className="text-xs text-white/80">{location.county} - {location.distance}</p>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {location.description}
                      </p>

                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <Building2 className="h-3.5 w-3.5" />
                        <span>{location.nearbyHospitals.length} hospitals served</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {location.services.slice(0, 2).map((service) => (
                          <Badge key={service} variant="secondary" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                        {location.services.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{location.services.length - 2}
                          </Badge>
                        )}
                      </div>
                      
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:underline">
                        View {location.name} details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* By County */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              By Region
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Service Areas by County
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
              We cover five major counties in the Chicagoland area.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {counties.filter(c => c.locations.length > 0).map((county) => (
              <Card key={county.name} className="bg-card">
                <CardContent className="p-5">
                  <h3 className="font-semibold text-lg mb-3">{county.name}</h3>
                  <ul className="space-y-2">
                    {county.locations.map((location) => (
                      <li key={location.slug}>
                        <Link 
                          href={`/locations/${location.slug}`}
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          <MapPin className="h-3.5 w-3.5 text-primary" />
                          {location.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Areas */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              Extended Coverage
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary">
              Additional Communities
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
              Beyond our featured locations, we serve many other communities within 100 miles of Chicago. 
              Call us to confirm service availability.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {additionalAreas.map((area) => (
              <div key={area} className="flex items-center gap-2 text-sm p-2 rounded-lg hover:bg-muted/50 transition-colors">
                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Types */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              What We Offer
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase text-secondary-foreground">
              Services Available
            </h2>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <Link href="/services/medical" className="group">
              <Card className="h-full hover:shadow-lg transition-all border-secondary-foreground/10">
                <CardContent className="p-5 text-center">
                  <div className="p-3 rounded-full bg-primary/10 w-fit mx-auto mb-3">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Medical Transport</h3>
                  <p className="text-sm text-secondary-foreground/70">
                    Dialysis, chemotherapy, rehabilitation, appointments
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/services/senior" className="group">
              <Card className="h-full hover:shadow-lg transition-all border-secondary-foreground/10">
                <CardContent className="p-5 text-center">
                  <div className="p-3 rounded-full bg-primary/10 w-fit mx-auto mb-3">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Senior Transportation</h3>
                  <p className="text-sm text-secondary-foreground/70">
                    Shopping, social visits, errands, appointments
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/services/airport" className="group">
              <Card className="h-full hover:shadow-lg transition-all border-secondary-foreground/10">
                <CardContent className="p-5 text-center">
                  <div className="p-3 rounded-full bg-primary/10 w-fit mx-auto mb-3">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Airport Pickup</h3>
                  <p className="text-sm text-secondary-foreground/70">
                    O&apos;Hare & Midway with flight tracking
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/services/events" className="group">
              <Card className="h-full hover:shadow-lg transition-all border-secondary-foreground/10">
                <CardContent className="p-5 text-center">
                  <div className="p-3 rounded-full bg-primary/10 w-fit mx-auto mb-3">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Private Events</h3>
                  <p className="text-sm text-secondary-foreground/70">
                    Family gatherings, outings, special occasions
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl uppercase text-primary-foreground mb-6">
            Not Sure If We<br />Serve Your Area?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-xl mx-auto">
            Call us to confirm service availability. We cover most of Chicagoland and can often accommodate special requests within our 100-mile radius.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/book" 
              className="group inline-flex items-center bg-secondary text-white pl-8 pr-2 py-2 rounded-full text-lg font-semibold hover:bg-secondary/90 transition-colors"
            >
              Book Online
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
