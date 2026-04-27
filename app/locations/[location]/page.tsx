import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Phone, MapPin, Shield, Clock, CheckCircle, Building2, 
  Stethoscope, Users, Plane, ArrowRight, Star, Heart,
  CalendarCheck, CreditCard, Navigation
} from "lucide-react"
import { getLocation, getAllLocationSlugs, locations } from "@/lib/locations"
import { companyInfo } from "@/lib/company-info"

interface PageProps {
  params: Promise<{ location: string }>
}

export async function generateStaticParams() {
  return getAllLocationSlugs().map((location) => ({ location }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { location: slug } = await params
  const location = getLocation(slug)
  
  if (!location) {
    return { title: "Location Not Found" }
  }

  return {
    title: `${location.name} Senior & Medical Transportation | Direct Transit`,
    description: `Safe, reliable senior and medical transportation in ${location.name}, ${location.county}. Serving ${location.nearbyHospitals.map(h => h.name).slice(0, 3).join(', ')}. Certified drivers, insurance-friendly billing, 24/7 availability.`,
    keywords: `senior transportation ${location.name}, medical transport ${location.name}, wheelchair transport ${location.county}, non-emergency medical transportation ${location.name}, NEMT ${location.name}`,
    openGraph: {
      title: `${location.name} Senior & Medical Transportation | Direct Transit`,
      description: `${location.description} Book your ride today.`,
    },
  }
}

const serviceIcons: Record<string, typeof Stethoscope> = {
  "Senior Medical Transport": Stethoscope,
  "Senior Transportation": Users,
  "Airport Pickups": Plane,
  "Private Events": Users,
}

export default async function LocationPage({ params }: PageProps) {
  const { location: slug } = await params
  const location = getLocation(slug)

  if (!location) {
    notFound()
  }

  const nearbyLocations = locations
    .filter(loc => loc.slug !== slug)
    .slice(0, 4)

  const imageExtension = location.slug === "orland-park" ? "png" : "jpg"

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] lg:min-h-[70vh]">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={`/images/location-${location.slug}.${imageExtension}`}
            alt={`${location.name} area`}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-secondary/40" />
        </div>

        <div className="relative z-10 container mx-auto px-4 pt-32 pb-16 lg:pb-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1 px-4 py-1.5 bg-white/10 text-white text-sm font-medium rounded-full mb-4">
              <MapPin className="h-3 w-3" />
              {location.county} {location.distance !== "City Center" && `• ${location.distance} of Chicago`}
            </span>
            
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl uppercase tracking-tight mb-4 text-balance text-white">
              {location.name} Senior & Medical Transportation
            </h1>
            
            <p className="text-lg text-white/90 mb-6 max-w-2xl leading-relaxed">
              {location.longDescription}
            </p>

            {(location.population || location.seniorPopulation) && (
              <div className="flex flex-wrap gap-4 mb-6 text-sm">
                {location.population && (
                  <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-white">
                    <Users className="h-4 w-4" />
                    <span>Population: {location.population}</span>
                  </div>
                )}
                {location.seniorPopulation && (
                  <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-white">
                    <Heart className="h-4 w-4" />
                    <span>{location.seniorPopulation}</span>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/book">Book a Ride in {location.name}</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/30 text-white hover:bg-white/10 bg-transparent">
                <a href={companyInfo.contact.phoneTel} className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  {companyInfo.contact.phone}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl uppercase tracking-tight text-secondary mb-2">
            Transportation Services in {location.name}
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            Professional, reliable transportation tailored to your needs.
          </p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {location.services.map((service) => {
              const Icon = serviceIcons[service] || CheckCircle
              const serviceSlug = service.toLowerCase().replace(/ /g, '-')
              return (
                <Card key={service} className="hover:shadow-md hover:border-primary/20 transition-all">
                  <CardContent className="p-5">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{service}</h3>
                    <Link 
                      href={`/services/${serviceSlug}`}
                      className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Learn more <ArrowRight className="h-3 w-3" />
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Hospitals & Medical Facilities */}
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl uppercase tracking-tight text-secondary mb-2">
            Hospitals & Medical Facilities We Serve
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            We transport patients to these {location.name} area facilities daily. Our drivers know the best routes, drop-off points, and parking areas.
          </p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {location.nearbyHospitals.map((hospital) => (
              <Card key={hospital.name} className="bg-card">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Building2 className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm">{hospital.name}</h3>
                      <p className="text-xs text-muted-foreground">{hospital.type}</p>
                      {hospital.address && (
                        <p className="text-xs text-muted-foreground mt-1 truncate">{hospital.address}</p>
                      )}
                    </div>
                  </div>
                  {hospital.address && (
                    <Link
                      href={`/book?serviceType=medical&destination=${encodeURIComponent(hospital.name)}&destinationAddress=${encodeURIComponent(hospital.address)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                    >
                      <ArrowRight className="h-3 w-3" />
                      Book ride to {hospital.name.split(' ').slice(0, 2).join(' ')}
                    </Link>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Senior Centers */}
      {location.seniorCenters && location.seniorCenters.length > 0 && (
        <section className="py-12 lg:py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl md:text-3xl uppercase tracking-tight text-secondary mb-2">
              Senior Centers & Resources in {location.name}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl">
              We partner with local senior centers to provide reliable transportation for programs and activities.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-3">
              {location.seniorCenters.map((center) => (
                <div key={center} className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg">
                  <Heart className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-sm font-medium">{center}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="py-12 lg:py-16 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl uppercase tracking-tight mb-8">
            Why {location.name} Families Choose Direct Transit
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Certified Drivers</h3>
                <ul className="text-sm text-secondary-foreground/80 space-y-1">
                  <li>Background checked</li>
                  <li>Defensive driving certified</li>
                  <li>Senior care trained</li>
                </ul>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">24/7 Availability</h3>
                <ul className="text-sm text-secondary-foreground/80 space-y-1">
                  <li>Same-day booking</li>
                  <li>Last-minute trips</li>
                  <li>Early morning appointments</li>
                </ul>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Flexible Payment</h3>
                <ul className="text-sm text-secondary-foreground/80 space-y-1">
                  <li>Insurance accepted</li>
                  <li>Credit/debit cards</li>
                  <li>PayPal, CashApp, Zelle</li>
                </ul>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Navigation className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Local Knowledge</h3>
                <ul className="text-sm text-secondary-foreground/80 space-y-1">
                  <li>We know {location.name}</li>
                  <li>Efficient routes</li>
                  <li>Hospital drop-off expertise</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhoods & Zip Codes */}
      {(location.keyNeighborhoods || location.zipCodes) && (
        <section className="py-12 lg:py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl md:text-3xl uppercase tracking-tight text-secondary mb-8">
              Areas We Cover in {location.name}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {location.keyNeighborhoods && (
                <div>
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    Neighborhoods Served
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {location.keyNeighborhoods.map((neighborhood) => (
                      <Badge key={neighborhood} variant="outline" className="text-sm">
                        {neighborhood}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              {location.zipCodes && (
                <div>
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <CalendarCheck className="h-4 w-4 text-primary" />
                    Zip Codes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {location.zipCodes.map((zip) => (
                      <Badge key={zip} variant="secondary" className="text-sm font-mono">
                        {zip}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Nearby Service Areas */}
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl uppercase tracking-tight text-secondary mb-2">
            Nearby Service Areas
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            We also serve these nearby communities with the same reliable service.
          </p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {nearbyLocations.map((loc) => (
              <Link 
                key={loc.slug} 
                href={`/locations/${loc.slug}`}
                className="group"
              >
                <Card className="hover:shadow-md hover:border-primary/20 transition-all h-full">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <h3 className="font-semibold">{loc.name}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{loc.county}</p>
                    <span className="text-sm text-primary group-hover:underline inline-flex items-center gap-1">
                      View services <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="mt-6 text-center">
            <Link href="/locations" className="text-primary hover:underline inline-flex items-center gap-1">
              View all service areas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto bg-muted/30 border-0">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="text-lg mb-4 italic">
                &ldquo;Direct Transit has been a blessing for getting my mother to her appointments in {location.name}. 
                The drivers are always on time, patient, and treat her with such respect. 
                I finally have peace of mind knowing she&apos;s in good hands.&rdquo;
              </blockquote>
              <p className="text-sm text-muted-foreground">
                — Satisfied family member, {location.name}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 lg:py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl uppercase tracking-tight mb-3">
            Ready to Book Your Ride in {location.name}?
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
            Book online in minutes or call us. First-time customers get 25% off with code FIRST25.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/book">Book Your Ride Now</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent">
              <Link href="/first-ride">Claim First-Ride Discount</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
