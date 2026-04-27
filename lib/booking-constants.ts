import { 
  Stethoscope, 
  Heart, 
  Plane, 
  PartyPopper 
} from "lucide-react"

export const bookingServiceTypes = [
  { id: "medical", label: "Medical", fullLabel: "Medical Appointment", icon: Stethoscope },
  { id: "senior", label: "Senior", fullLabel: "Senior Transportation", icon: Heart },
  { id: "airport", label: "Airport", fullLabel: "Airport Pickup/Dropoff", icon: Plane },
  { id: "events", label: "Events", fullLabel: "Private Event", icon: PartyPopper },
] as const

export type ServiceTypeId = typeof bookingServiceTypes[number]["id"]

export const tripTypes = [
  { id: "appointment", label: "Appointment", description: "Fixed arrival time" },
  { id: "willcall", label: "Will Call", description: "Pickup when ready" },
] as const

export type TripTypeId = (typeof tripTypes)[number]["id"]
