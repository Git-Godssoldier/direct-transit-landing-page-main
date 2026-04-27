"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Phone, Menu, X, ArrowRight } from "lucide-react"
import { companyInfo } from "@/lib/company-info"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6">
      <nav className="container mx-auto flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/images/logo.png"
            alt="Direct Transit"
            width={160}
            height={53}
            className="h-10 md:h-12 w-auto"
            priority
          />
        </Link>

        {/* Desktop Nav - pill style */}
        <div className="hidden md:flex items-center gap-1 bg-white/95 backdrop-blur-sm rounded-full px-2 py-1.5 shadow-lg">
          <Link href="/" className="px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-full transition-colors">
            Home
          </Link>
          <Link href="/about" className="px-4 py-2 text-sm font-medium text-secondary hover:bg-primary/10 rounded-full transition-colors">
            About
          </Link>
          <Link href="/services" className="px-4 py-2 text-sm font-medium text-secondary hover:bg-primary/10 rounded-full transition-colors">
            Services
          </Link>
          <Link href="/services/school" className="px-4 py-2 text-sm font-medium text-secondary hover:bg-primary/10 rounded-full transition-colors">
            School
          </Link>
          <Link href="/drivers" className="px-4 py-2 text-sm font-medium text-secondary hover:bg-primary/10 rounded-full transition-colors">
            Drivers
          </Link>
          <Link href="/locations" className="px-4 py-2 text-sm font-medium text-secondary hover:bg-primary/10 rounded-full transition-colors">
            Areas
          </Link>
          <Link href="/safety" className="px-4 py-2 text-sm font-medium text-secondary hover:bg-primary/10 rounded-full transition-colors">
            Safety
          </Link>
          <Link href="/pricing" className="px-4 py-2 text-sm font-medium text-secondary hover:bg-primary/10 rounded-full transition-colors">
            Plans
          </Link>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={companyInfo.contact.phoneTel}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white hover:text-primary transition-colors"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden lg:inline">{companyInfo.contact.phone}</span>
          </a>
          <Link 
            href="/book" 
            className="group inline-flex items-center bg-primary text-primary-foreground pl-5 pr-1.5 py-1.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Book Now
            <span className="ml-2 w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-sm bg-secondary border-none p-0">
            <div className="flex flex-col h-full p-8">
              <div className="flex items-center justify-between mb-12">
                <Image
                  src="/images/logo.png"
                  alt="Direct Transit"
                  width={140}
                  height={46}
                  className="h-10 w-auto"
                />
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/10 rounded-full"
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>

              <nav className="flex flex-col gap-1">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About" },
                  { href: "/services", label: "Services" },
                  { href: "/services/school", label: "School & Youth" },
                  { href: "/drivers", label: "Our Drivers" },
                  { href: "/locations", label: "Service Areas" },
                  { href: "/safety", label: "Safety" },
                  { href: "/pricing", label: "Pricing & Membership" },
                  { href: "/partners", label: "Partners" },
                ].map((link) => (
                  <Link 
                    key={link.href}
                    href={link.href} 
                    onClick={() => setIsOpen(false)} 
                    className="font-display text-3xl uppercase text-white py-3 border-b border-white/10 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto space-y-4">
                <a
                  href={companyInfo.contact.phoneTel}
                  className="flex items-center gap-3 text-lg text-white"
                >
                  <Phone className="h-5 w-5 text-primary" />
                  {companyInfo.contact.phone}
                </a>
                <Link 
                  href="/book" 
                  onClick={() => setIsOpen(false)}
                  className="group flex items-center justify-between w-full bg-primary text-primary-foreground pl-6 pr-2 py-3 rounded-full text-lg font-semibold"
                >
                  Book a Ride
                  <span className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
