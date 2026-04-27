import React from "react"
import type { Metadata } from 'next'
import { Bebas_Neue, Source_Sans_3 } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SiteLayout } from "@/components/site-layout"
import './globals.css'

const sourceSans = Source_Sans_3({ 
  subsets: ["latin"],
  variable: '--font-sans',
  weight: ['300', '400', '600', '700']
});

const bebasNeue = Bebas_Neue({ 
  weight: "400",
  subsets: ["latin"],
  variable: '--font-display'
});

export const metadata: Metadata = {
  title: 'Direct Transit | Chicago Senior & Medical Transportation',
  description: 'Safe, reliable non-emergency medical and senior transportation in Chicagoland. Certified drivers, insurance-friendly billing, 24/7 availability. Book your ride today.',
  keywords: 'senior transportation Chicago, medical transport, wheelchair transport, airport pickup Chicago, O\'Hare transport, Midway airport shuttle',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Direct Transit | Chicago Senior & Medical Transportation',
    description: 'Safe, reliable non-emergency medical and senior transportation in Chicagoland.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${bebasNeue.variable}`}>
      <body className="font-sans antialiased">
        <SiteLayout>{children}</SiteLayout>
        <Analytics />
      </body>
    </html>
  )
}
