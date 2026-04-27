import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Gift,
  Phone,
  CheckCircle,
  Clock,
  Shield,
  ArrowRight,
  Star,
  Percent,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"

export const metadata: Metadata = {
  title: "First Ride Discount - 25% Off | Direct Transit Chicago",
  description: "Get 25% off your first ride with Direct Transit. Try our senior and medical transportation service risk-free.",
}

const benefits = [
  {
    icon: Shield,
    title: "Certified Drivers",
    description: "All drivers trained in senior care and defensive driving",
  },
  {
    icon: Clock,
    title: "On-Time Guarantee",
    description: "We arrive within your requested pickup window",
  },
  {
    icon: CheckCircle,
    title: "Insurance-Friendly",
    description: "Clear receipts that work with private insurance",
  },
]

const testimonials = [
  {
    quote: "We tried Direct Transit after years of unreliable rideshares. Now they're our only call.",
    author: "Linda M.",
    location: "Naperville",
  },
  {
    quote: "The driver was patient, helped Mom with her walker, and made sure she got inside safely.",
    author: "Robert K.",
    location: "Schaumburg",
  },
]

export default function FirstRidePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full">
                Limited Time Offer
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-secondary">
                25% Off Your First Ride
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Experience the Direct Transit difference risk-free. Try our senior and 
                medical transportation service with a 25% discount on your first trip. 
                See why hundreds of families trust us.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-center gap-2">
                    <benefit.icon className="h-4 w-4 text-primary" />
                    <span>{benefit.title}</span>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                <p className="text-sm">
                  <span className="font-bold">Use code FIRSTRIDE</span> when booking or mention 
                  this offer when calling. Valid for new customers only.
                </p>
              </div>
            </div>

            {/* Claim Form */}
            <Card className="border-2 border-accent/30">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Percent className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="font-display text-2xl uppercase text-secondary">Claim Your Discount</CardTitle>
                <CardDescription>
                  Enter your details and we&apos;ll send your discount code plus a link to book.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="Jane" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Smith" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="jane@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="(888) 651-6944" />
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    Get My Discount Code
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Discount expires 30 days after registration. One use per new customer.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-tight text-secondary">
              How to Use Your First Ride Discount
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-lg font-bold mx-auto">
                1
              </div>
              <h3 className="font-semibold">Claim Your Code</h3>
              <p className="text-sm text-muted-foreground">
                Fill out the form above or call us to get your unique discount code.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-lg font-bold mx-auto">
                2
              </div>
              <h3 className="font-semibold">Book Your Ride</h3>
              <p className="text-sm text-muted-foreground">
                Schedule online or call. Enter your code at checkout or mention it on the phone.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-lg font-bold mx-auto">
                3
              </div>
              <h3 className="font-semibold">Enjoy the Ride</h3>
              <p className="text-sm text-muted-foreground">
                Experience our professional, caring service — then tell us what you think!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-3xl md:text-4xl uppercase tracking-tight text-secondary">
                What You&apos;ll Experience
              </h2>
              <p className="text-muted-foreground text-lg">
                Your first ride shows you exactly why families across Chicagoland trust 
                Direct Transit for their medical and senior transportation needs.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Punctual Pickup</h4>
                    <p className="text-sm text-muted-foreground">
                      Driver arrives within your requested window and calls before arrival.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Door-to-Door Service</h4>
                    <p className="text-sm text-muted-foreground">
                      We escort your loved one from their door to the clinic and back.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Patient, Caring Service</h4>
                    <p className="text-sm text-muted-foreground">
                      No rushing. We take time to ensure comfort and dignity.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Clear Receipt</h4>
                    <p className="text-sm text-muted-foreground">
                      Documentation that works with private insurance for reimbursement.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div className="space-y-6">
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

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <Gift className="h-12 w-12 mx-auto" />
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-tight">
              Ready to Try Direct Transit?
            </h2>
            <p className="text-primary-foreground/80">
              Claim your 25% first-ride discount and experience reliable, caring transportation. 
              Or call us to book directly and mention code FIRSTRIDE.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/book">Book Your First Ride</Link>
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
    </>
  )
}
