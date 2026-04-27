import { Building2, CheckCircle2, ArrowRight, Phone, Mail, Award, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import CorporateInquiryForm from './corporate-inquiry-form'
import { companyInfo } from '@/lib/company-info'

export default function CorporateMembershipPage() {
  const benefits = [
    "Up to 40 medical rides per month included",
    "Additional rides at 25% discounted rate",
    "Monthly reporting and performance tracking",
    "Dedicated account manager and priority support",
    "Insurance reimbursement paperwork assistance",
    "Flexible invoicing and billing options"
  ]

  return (
    <div className="min-h-screen bg-background py-16 lg:py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
              For Organizations & Clinics
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase text-secondary mb-6 leading-tight">
              Predictable Transport for Your Patients
            </h1>
            <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
              Our Corporate Contract Package provides a turnkey solution for healthcare providers, senior centers, and case managers who need reliable, high-volume transportation.
            </p>
            <div className="flex flex-wrap gap-3 mb-8 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-4 w-4 text-primary" />
                MBE Certified
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Illinois Impact Certified
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-8">
              Backed by industry veterans with 40+ years of paratransit expertise.
            </p>

            <div className="space-y-4 mb-10">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <span className="text-lg text-secondary/80">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-6">
              <div className="flex flex-col">
                <span className="text-xs uppercase font-bold text-muted-foreground tracking-widest mb-1">Starting At</span>
                <span className="text-3xl font-bold text-primary">$2,500<span className="text-lg text-muted-foreground font-normal">/mo</span></span>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="flex flex-col justify-center">
                <p className="text-sm text-muted-foreground">Custom volume pricing available for larger organizations.</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-border">
            <h2 className="font-display text-2xl uppercase text-secondary mb-2">Inquire Now</h2>
            <p className="text-muted-foreground mb-8 text-sm">Tell us about your organization and we&apos;ll reach out within 24 hours.</p>
            <CorporateInquiryForm />
          </div>
        </div>

        <div className="bg-secondary text-secondary-foreground rounded-3xl p-12 md:p-16 text-center shadow-xl relative overflow-hidden">
          {/* Background Decor */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl uppercase mb-6">Need immediate assistance?</h2>
            <p className="text-white/70 text-lg mb-10 leading-relaxed">
              If you&apos;re looking to set up a block of rides today or have urgent transport needs, give our partnership team a call.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild className="h-14 px-8 rounded-full text-lg shadow-lg" size="lg">
                <a href={companyInfo.contact.phoneTel}>
                  <Phone className="mr-2 h-5 w-5" />
                  {companyInfo.contact.phone}
                </a>
              </Button>
              <Button asChild variant="outline" className="h-14 px-8 rounded-full text-lg border-white/20 hover:bg-white/10 text-white" size="lg">
                <a href="mailto:partners@direct-transit.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Email Partnerships
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
