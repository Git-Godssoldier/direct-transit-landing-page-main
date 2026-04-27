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
  Users,
  ArrowRight,
  Share2,
  FileText,
  Heart,
} from "lucide-react"
import { companyInfo } from "@/lib/company-info"

export const metadata: Metadata = {
  title: "Referral Program | Direct Transit Chicago",
  description: "Earn rewards for referring families to Direct Transit. Get credits or gift cards when your referrals complete rides.",
}

const howItWorks = [
  {
    step: "1",
    title: "Share Your Link",
    description: "Get your unique referral link or printable cards to share with family, friends, or colleagues.",
  },
  {
    step: "2",
    title: "Friend Books a Ride",
    description: "When someone uses your link to book, they're connected to your account as a referral.",
  },
  {
    step: "3",
    title: "They Complete 2 Rides",
    description: "Once your referral completes their second paid trip, your reward is activated.",
  },
  {
    step: "4",
    title: "You Get Rewarded",
    description: "Choose between ride credits or gift cards. No limit on how many people you can refer.",
  },
]

const whoCanRefer = [
  {
    icon: Heart,
    title: "Family Members",
    description: "Know another family managing elder care? Share a service that actually works.",
  },
  {
    icon: Users,
    title: "Case Managers",
    description: "Help your clients find reliable transportation while earning rewards.",
  },
  {
    icon: FileText,
    title: "Clinic Schedulers",
    description: "Recommend trusted transport to patients and get rewarded for successful referrals.",
  },
  {
    icon: Share2,
    title: "Anyone",
    description: "If you know someone who needs reliable medical or senior transport, you can refer them.",
  },
]

const rewards = [
  {
    title: "Ride Credits",
    value: "$25",
    description: "Per successful referral",
    details: "Applied to your account for future rides",
  },
  {
    title: "Gift Card Option",
    value: "$20",
    description: "Amazon or Visa gift card",
    details: "Mailed within 2 weeks of qualifying",
  },
]

export default function ReferralPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full">
                Referral Program
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-secondary">
                Share Direct Transit, Earn Rewards
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Know someone who needs reliable transportation for medical appointments or 
                senior care? Refer them to Direct Transit and earn credits or gift cards 
                when they become regular riders.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Gift className="h-4 w-4 text-primary" />
                  <span>$25 per referral</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>No limit on referrals</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <a href="#signup">Get Your Referral Link</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href={companyInfo.contact.phoneTel} className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Questions? Call Us
                  </a>
                </Button>
              </div>
            </div>

            {/* Rewards Cards */}
            <div className="grid gap-4">
              {rewards.map((reward) => (
                <Card key={reward.title} className="border-2 border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{reward.title}</p>
                        <p className="text-3xl font-bold text-primary">{reward.value}</p>
                        <p className="text-sm font-medium">{reward.description}</p>
                      </div>
                      <div className="text-right">
                        <Gift className="h-8 w-8 text-primary mb-2" />
                        <p className="text-xs text-muted-foreground">{reward.details}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-tight text-secondary">
              How the Referral Program Works
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item) => (
              <div key={item.step} className="relative">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-lg font-bold">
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

      {/* Who Can Refer */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-tight text-secondary">
              Who Can Participate
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our referral program is open to everyone who knows someone needing reliable transportation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whoCanRefer.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sign Up Form */}
      <section id="signup" className="py-16 lg:py-24 bg-muted/30 scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="font-display text-2xl uppercase text-secondary">Get Your Referral Link</CardTitle>
                <CardDescription>
                  Sign up to receive your unique referral link and printable referral cards.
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
                  <div className="space-y-2">
                    <Label htmlFor="role">How would you describe yourself?</Label>
                    <select 
                      id="role" 
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Select one...</option>
                      <option value="family">Family member / Caregiver</option>
                      <option value="case-manager">Case Manager</option>
                      <option value="clinic">Clinic Staff / Scheduler</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    Get My Referral Link
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    By signing up, you agree to our{" "}
                    <Link href="/terms" className="underline">Terms of Service</Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="underline">Privacy Policy</Link>.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl uppercase tracking-tight text-secondary text-center mb-12">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              <div className="border-b pb-6">
                <h3 className="font-semibold mb-2">When do I get my reward?</h3>
                <p className="text-muted-foreground">
                  You receive your reward after your referral completes their second paid trip. 
                  Ride credits are applied immediately; gift cards are mailed within 2 weeks.
                </p>
              </div>
              <div className="border-b pb-6">
                <h3 className="font-semibold mb-2">Is there a limit to how many people I can refer?</h3>
                <p className="text-muted-foreground">
                  No limit! Refer as many people as you like. Each successful referral earns you a reward.
                </p>
              </div>
              <div className="border-b pb-6">
                <h3 className="font-semibold mb-2">Do my referrals get any discount?</h3>
                <p className="text-muted-foreground">
                  Yes! New customers referred through the program also receive our first-ride discount of 25% off.
                </p>
              </div>
              <div className="border-b pb-6">
                <h3 className="font-semibold mb-2">Can I get printable referral cards?</h3>
                <p className="text-muted-foreground">
                  Yes, after signing up we&apos;ll email you a PDF with printable referral cards that include 
                  your unique referral code.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
