/**
 * Verified customer testimonials for Direct Transit, LLC.
 * Organized by service type for reuse across pages.
 */

export type TestimonialCategory =
  | "general"
  | "speed"
  | "school"
  | "wheelchair"
  | "professionalism"
  | "senior"
  | "medical"
  | "airport"

export interface Testimonial {
  id: string
  category: TestimonialCategory
  quote: string
  author?: string
  location?: string
  context?: string
  stars?: number
}

export const testimonials: Testimonial[] = [
  {
    id: "general-best",
    category: "general",
    quote:
      "Direct Transit is THE BEST! Their whole team is friendly, responsive and reliable. They are professional and fair, their vehicles are clean & safe. I trust them with my family's and my client's transportation needs.",
    stars: 5,
  },
  {
    id: "speed-fast",
    category: "speed",
    quote: "They come so fast! Exactly when I needed them.",
    stars: 5,
  },
  {
    id: "school-pickup",
    category: "school",
    quote:
      "We have been using Direct Transit for school pickup and drop offs this year and they have been invaluable. They are reliable, responsive, and organized.",
    stars: 5,
  },
  {
    id: "school-homeschool",
    category: "school",
    quote:
      "Direct Transportation is absolutely AMAZING! Their level of detail and professionalism is top tier! I schedule trips with Marlon and his team to transport a small homeschool pod (teachers and children ages 5-8) for monthly field trips.",
    stars: 5,
  },
  {
    id: "school-year",
    category: "school",
    quote:
      "I have been using Direct Transit to transport my young children home from school for the past year and they are wonderful to work with - the team is friendly and warm with my children and the whole operation is extremely professional.",
    stars: 5,
  },
  {
    id: "wheelchair-powered",
    category: "wheelchair",
    quote:
      "These guys are great. Good drivers and services for powered chair transport. Been using them for months and only had one issue during the entire time. And that wasn't even on them.",
    stars: 5,
  },
  {
    id: "professionalism-chicago",
    category: "professionalism",
    quote: "Most professional transportation service in Chicago, 10/10!",
    stars: 5,
  },
  {
    id: "value-recommend",
    category: "general",
    quote:
      "Good transportation companies are hard to come by, this is one that I'll definitely be recommending!",
    stars: 5,
  },
  {
    id: "vehicles-clean",
    category: "general",
    quote: "The vehicles are new and clean!!",
    stars: 5,
  },
]

/** Get testimonials by category. */
export function getTestimonialsByCategory(
  category: TestimonialCategory
): Testimonial[] {
  return testimonials.filter((t) => t.category === category)
}

/** Get a single testimonial by id. */
export function getTestimonialById(id: string): Testimonial | undefined {
  return testimonials.find((t) => t.id === id)
}

/** Get one testimonial per category for homepage or summary use. */
export function getFeaturedTestimonials(
  categories: TestimonialCategory[]
): Testimonial[] {
  return categories
    .map((cat) => testimonials.find((t) => t.category === cat))
    .filter((t): t is Testimonial => t != null)
}
