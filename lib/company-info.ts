/**
 * Verified company information for Direct Transit, LLC.
 * Single source of truth for site-wide content.
 */

export const companyInfo = {
  name: "Direct Transit, LLC",
  founded: 2022,
  tagline: "Taking Transportation in a New Direction",
  mission:
    "Taking Transportation in a New Direction — Direct Transit specializes in providing safe, professional, and timely transportation services with a focus on Private Non-Emergency Medical appointments, Senior Transportation, and specialized transport needs.",
  vision:
    "To expand our proven transportation model to serve communities across the United States, setting the standard for quality, reliability, and innovation in NEMT and paratransit operations.",
  coreValues: ["Trust", "Reliability", "Professionalism"] as const,

  headquarters: {
    address: "5113 S Harper Ave, Suite 2C",
    city: "Chicago",
    state: "IL",
    zip: "60615",
    /** Full single-line address for display */
    full: "5113 S Harper Ave, Suite 2C Chicago, IL 60615",
  },

  contact: {
    phone: "(888) 651-6944",
    phoneTel: "tel:+18886516944",
    fax: "(708) 613-9599",
    email: "info@direct-transit.com",
    website: "www.direct-transit.com",
  },

  stats: {
    fleetSize: 9,
    annualMiles: 150_000,
    serviceRadiusMiles: 100,
    rating: 4.7,
    availability: "24/7/365",
  },

  certifications: [
    "Minority Business Enterprise (MBE) Certified",
    "Illinois Impact Certified Company",
    "HIPAA Compliant Operations",
    "Zero Safety Incidents Record",
  ] as const,

  leadership: [
    {
      name: "Marlon Fleming",
      role: "Chief Executive Officer",
      bio: "Founder with over 20 years of transportation industry experience, previously served as Dispatch Manager at Big Star Transit and Shuttle Operations Manager at SCR Medical Transportation.",
    },
    {
      name: "Lawrence Moore",
      role: "Operations Manager",
      bio: "",
    },
    {
      name: "Brandi Baxter",
      role: "Operators Manager",
      bio: "",
    },
    {
      name: "Janice Fleming",
      role: "HR/Accounting",
      bio: "",
    },
  ] as const,

  advisory: [
    {
      name: "Stanley & Pamela Rakestraw",
      role: "Industry Advisors",
      bio: "Former owners of SCR Medical Transportation, bringing 40+ years of paratransit expertise, national operational knowledge, regulatory compliance experience, and industry best practices.",
    },
  ] as const,

  serviceTerritory: {
    primary: "100-mile radius from Chicago, IL",
    coverage: ["Illinois", "Wisconsin", "Indiana"],
  },
} as const

export type CompanyInfo = typeof companyInfo
