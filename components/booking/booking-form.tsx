"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Phone, 
  Mail, 
  CheckCircle, 
  Loader2, 
  AlertCircle, 
  ExternalLink,
  ArrowRight,
  FileCheck
} from "lucide-react"
import { bookingServiceTypes as serviceTypes, tripTypes, type TripTypeId } from "@/lib/booking-constants"
import { LocationSearchInput } from "./location-search-input"
import { RouteMap } from "./route-map"
import { FareEstimate } from "./fare-estimate"
import { type LocationData, type Coordinates, parseMapboxAddress, geocodeAddress } from "@/lib/mapbox/client"
import { getDirections, type RouteInfo } from "@/lib/mapbox/directions"
import { calculateFareFromDistance, type FareBreakdown, type ServiceType } from "@/lib/mapbox/fare-calculator"

const assistanceOptions = [
  { id: "wheelchair", label: "Wheelchair" },
  { id: "walker", label: "Walker/Mobility aid" },
  { id: "door-escort", label: "Door escort" },
  { id: "oxygen", label: "Oxygen equipment" },
]

interface BookingResponse {
  success: boolean
  bookingId: string
  confirmationNumber: string
  status: string
  trackingUrl?: string
  message: string
  promoApplied?: {
    type: string
    value: number
  }
  membershipApplied?: {
    planName: string
    value: number
  }
  error?: string
}

export function BookingForm() {
  const [step, setStep] = useState(1)
  const [tripSubStep, setTripSubStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [bookingResult, setBookingResult] = useState<BookingResponse | null>(null)
  
  // Mapbox state
  const [pickupLocation, setPickupLocation] = useState<LocationData | null>(null)
  const [dropoffLocation, setDropoffLocation] = useState<LocationData | null>(null)
  const [routeInfo, setRouteInfo] = useState<RouteInfo | null>(null)
  const [fareBreakdown, setFareBreakdown] = useState<FareBreakdown | null>(null)
  const [isCalculatingRoute, setIsCalculatingRoute] = useState(false)
  const [isDestinationPrefilled, setIsDestinationPrefilled] = useState(false)
  
  const [formData, setFormData] = useState({
    serviceType: "",
    pickupDate: "",
    pickupTime: "",
    pickupAddress: "",
    pickupCity: "",
    pickupZip: "",
    pickupNotes: "",
    dropoffAddress: "",
    dropoffCity: "",
    dropoffZip: "",
    dropoffNotes: "",
    isRoundTrip: false,
    returnTime: "",
    tripType: "appointment" as TripTypeId,
    passengerFirstName: "",
    passengerLastName: "",
    passengerPhone: "",
    passengerEmail: "",
    bookerFirstName: "",
    bookerLastName: "",
    bookerEmail: "",
    bookerPhone: "",
    bookerRelationship: "",
    assistance: [] as string[],
    specialInstructions: "",
    promoCode: "",
    // Coordinate fields for API submission
    pickupLat: null as number | null,
    pickupLng: null as number | null,
    dropoffLat: null as number | null,
    dropoffLng: null as number | null,
    distanceMiles: null as number | null,
    durationMinutes: null as number | null,
    estimatedFare: null as number | null,
  })

  // Refs for cleanup and async safety
  const isMountedRef = useRef(true)
  const routeDebounceRef = useRef<NodeJS.Timeout | undefined>(undefined)

  const searchParams = useSearchParams()

  useEffect(() => {
    const serviceType = searchParams.get("serviceType")
    const pickup = searchParams.get("pickup")
    const date = searchParams.get("date")
    const returnDate = searchParams.get("returnDate")
    const destination = searchParams.get("destination")
    const destinationAddress = searchParams.get("destinationAddress")

    if (serviceType || pickup || date || returnDate) {
      setFormData((prev) => ({
        ...prev,
        ...(serviceType && { serviceType }),
        ...(pickup && { pickupAddress: pickup }),
        ...(date && { pickupDate: date }),
        ...(returnDate && { isRoundTrip: true, returnTime: "" }),
      }))

      // Advance tripSubStep based on pre-filled data so users don't start over
      if (serviceType && date) {
        setTripSubStep(3) // Jump to pickup address entry
      } else if (serviceType) {
        setTripSubStep(2) // Jump to date/time selection
      }
    }

    // Handle pre-filled destination (e.g., from hospital booking links)
    if (destinationAddress) {
      const geocodeDestination = async () => {
        const location = await geocodeAddress(destinationAddress)
        if (location && isMountedRef.current) {
          setDropoffLocation(location)
          setIsDestinationPrefilled(true)
          const parsed = parseMapboxAddress(location.address)
          setFormData((prev) => ({
            ...prev,
            dropoffAddress: location.address,
            dropoffCity: parsed.city,
            dropoffZip: parsed.zip,
            dropoffLat: location.coordinates.lat,
            dropoffLng: location.coordinates.lng,
            dropoffNotes: destination ? `Destination: ${destination}` : "",
          }))
          // If we have a destination and service type, skip to pickup address step
          if (serviceType) {
            setTripSubStep(3)
          }
        }
      }
      geocodeDestination()
    }
  }, [searchParams])

  // Cleanup: mark component as unmounted to prevent state updates
  useEffect(() => {
    return () => {
      isMountedRef.current = false
    }
  }, [])

  const updateFormData = (field: string, value: string | boolean | string[] | number | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  // Handle pickup location change from Mapbox SearchBox
  const handlePickupChange = useCallback((location: LocationData | null) => {
    setPickupLocation(location)
    if (location) {
      const parsed = parseMapboxAddress(location.address)
      setFormData((prev) => ({
        ...prev,
        pickupAddress: location.address,
        pickupCity: parsed.city,
        pickupZip: parsed.zip,
        pickupLat: location.coordinates.lat,
        pickupLng: location.coordinates.lng,
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        pickupAddress: "",
        pickupCity: "",
        pickupZip: "",
        pickupLat: null,
        pickupLng: null,
      }))
      setRouteInfo(null)
      setFareBreakdown(null)
    }
  }, [])

  // Handle dropoff location change from Mapbox SearchBox
  const handleDropoffChange = useCallback((location: LocationData | null) => {
    setDropoffLocation(location)
    setIsDestinationPrefilled(false)
    if (location) {
      const parsed = parseMapboxAddress(location.address)
      setFormData((prev) => ({
        ...prev,
        dropoffAddress: location.address,
        dropoffCity: parsed.city,
        dropoffZip: parsed.zip,
        dropoffLat: location.coordinates.lat,
        dropoffLng: location.coordinates.lng,
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        dropoffAddress: "",
        dropoffCity: "",
        dropoffZip: "",
        dropoffLat: null,
        dropoffLng: null,
      }))
      setRouteInfo(null)
      setFareBreakdown(null)
    }
  }, [])

  // Calculate route and fare when both locations are set (debounced)
  useEffect(() => {
    // Clear any pending debounce timeout
    if (routeDebounceRef.current) {
      clearTimeout(routeDebounceRef.current)
    }

    // Early exit if missing locations
    if (!pickupLocation?.coordinates || !dropoffLocation?.coordinates) {
      setRouteInfo(null)
      setFareBreakdown(null)
      return
    }

    setIsCalculatingRoute(true)

    // Debounce route calculation by 500ms to avoid rapid API calls
    routeDebounceRef.current = setTimeout(async () => {
      try {
        const route = await getDirections(
          pickupLocation.coordinates,
          dropoffLocation.coordinates
        )
        
        // Only update state if component is still mounted
        if (!isMountedRef.current) return

        if (route) {
          setRouteInfo(route)
          
          // Calculate fare based on service type
          const serviceType = (formData.serviceType || "events") as ServiceType
          const fare = calculateFareFromDistance(route.distanceMiles, serviceType)
          setFareBreakdown(fare)
          
          // Update form data with route info
          setFormData((prev) => ({
            ...prev,
            distanceMiles: route.distanceMiles,
            durationMinutes: route.durationMinutes,
            estimatedFare: fare.total,
          }))
        }
      } catch (error) {
        // Only log errors if component is still mounted
        if (!isMountedRef.current) return
        console.error("Failed to calculate route:", error)
        setSubmitError("Failed to calculate route. Please try different addresses.")
      } finally {
        if (isMountedRef.current) {
          setIsCalculatingRoute(false)
        }
      }
    }, 500)

    // Cleanup on unmount or dependency change
    return () => {
      if (routeDebounceRef.current) {
        clearTimeout(routeDebounceRef.current)
      }
    }
  }, [pickupLocation?.coordinates, dropoffLocation?.coordinates, formData.serviceType])

  const toggleAssistance = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      assistance: prev.assistance.includes(id)
        ? prev.assistance.filter((a) => a !== id)
        : [...prev.assistance, id],
    }))
  }

  // Validate form data before submission
  const validateBookingForm = (): string[] => {
    const errors: string[] = []

    // Phone validation: 10 digits (US format)
    const phoneDigits = formData.passengerPhone.replace(/\D/g, "")
    if (phoneDigits.length !== 10) {
      errors.push("Passenger phone must be 10 digits")
    }

    // Email validation: basic format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (formData.bookerEmail && !emailRegex.test(formData.bookerEmail)) {
      errors.push("Invalid booker email format")
    }
    if (formData.passengerEmail && !emailRegex.test(formData.passengerEmail)) {
      errors.push("Invalid passenger email format")
    }

    // Coordinate validation: ensure locations were selected from Mapbox
    if (!formData.pickupLat || !formData.pickupLng) {
      errors.push("Please select a pickup location from the search results")
    }
    if (!formData.dropoffLat || !formData.dropoffLng) {
      errors.push("Please select a dropoff location from the search results")
    }

    // Date/time validation: must be in the future
    if (formData.pickupDate && formData.pickupTime) {
      const pickupDateTime = new Date(`${formData.pickupDate}T${formData.pickupTime}`)
      if (pickupDateTime <= new Date()) {
        errors.push("Pickup date and time must be in the future")
      }
    }

    // Required fields
    if (!formData.serviceType) {
      errors.push("Please select a service type")
    }
    if (!formData.passengerFirstName || !formData.passengerLastName) {
      errors.push("Passenger name is required")
    }
    if (!formData.bookerEmail) {
      errors.push("Booker email is required for confirmation")
    }

    return errors
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setSubmitError(null)

    // Validate before submission
    const validationErrors = validateBookingForm()
    if (validationErrors.length > 0) {
      setSubmitError(validationErrors.join(". "))
      setIsSubmitting(false)
      return
    }

    try {
      const payload = {
        serviceType: formData.serviceType,
        pickupDate: formData.pickupDate,
        pickupTime: formData.pickupTime,
        pickupAddress: formData.pickupAddress,
        pickupCity: formData.pickupCity,
        pickupZip: formData.pickupZip,
        pickupNotes: formData.pickupNotes || undefined,
        dropoffAddress: formData.dropoffAddress,
        dropoffCity: formData.dropoffCity,
        dropoffZip: formData.dropoffZip,
        dropoffNotes: formData.dropoffNotes || undefined,
        isRoundTrip: formData.isRoundTrip,
        returnTime: formData.isRoundTrip ? formData.returnTime : undefined,
        tripType: formData.tripType,
        passengerFirstName: formData.passengerFirstName,
        passengerLastName: formData.passengerLastName,
        passengerPhone: formData.passengerPhone,
        passengerEmail: formData.passengerEmail || undefined,
        wheelchairRequired: formData.assistance.includes("wheelchair"),
        mobilityAid: formData.assistance.includes("walker") ? "walker" : undefined,
        attendantRequired: formData.assistance.includes("door-escort"),
        oxygenRequired: formData.assistance.includes("oxygen"),
        specialInstructions: formData.specialInstructions || undefined,
        bookerFirstName: formData.bookerFirstName || undefined,
        bookerLastName: formData.bookerLastName || undefined,
        bookerPhone: formData.bookerPhone || undefined,
        bookerEmail: formData.bookerEmail,
        bookerRelationship: formData.bookerRelationship || undefined,
        promoCode: formData.promoCode || undefined,
        // Mapbox data
        pickupLat: formData.pickupLat,
        pickupLng: formData.pickupLng,
        dropoffLat: formData.dropoffLat,
        dropoffLng: formData.dropoffLng,
        distanceMiles: formData.distanceMiles,
        durationMinutes: formData.durationMinutes,
        estimatedFare: formData.estimatedFare,
      }

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      // Check if component is still mounted before updating state
      if (!isMountedRef.current) return

      const data: BookingResponse = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit booking")
      }

      setBookingResult(data)
      setIsSubmitted(true)
    } catch (error) {
      // Only update error state if component is still mounted
      if (!isMountedRef.current) return
      
      console.error("Booking submission error:", error)
      setSubmitError(
        error instanceof Error 
          ? error.message 
          : "An unexpected error occurred. Please call us at (888) 651-6944 to complete your booking."
      )
    } finally {
      if (isMountedRef.current) {
        setIsSubmitting(false)
      }
    }
  }

  const resetForm = () => {
    setIsSubmitted(false)
    setBookingResult(null)
    setSubmitError(null)
    setStep(1)
    setTripSubStep(1)
    setPickupLocation(null)
    setDropoffLocation(null)
    setRouteInfo(null)
    setFareBreakdown(null)
    setFormData({
      serviceType: "",
      pickupDate: "",
      pickupTime: "",
      pickupAddress: "",
      pickupCity: "",
      pickupZip: "",
      pickupNotes: "",
      dropoffAddress: "",
      dropoffCity: "",
      dropoffZip: "",
      dropoffNotes: "",
      isRoundTrip: false,
      returnTime: "",
      tripType: "appointment",
      passengerFirstName: "",
      passengerLastName: "",
      passengerPhone: "",
      passengerEmail: "",
      bookerFirstName: "",
      bookerLastName: "",
      bookerEmail: "",
      bookerPhone: "",
      bookerRelationship: "",
      assistance: [],
      specialInstructions: "",
      promoCode: "",
      pickupLat: null,
      pickupLng: null,
      dropoffLat: null,
      dropoffLng: null,
      distanceMiles: null,
      durationMinutes: null,
      estimatedFare: null,
    })
  }

  // Success state
  if (isSubmitted && bookingResult) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
          <CheckCircle className="h-10 w-10 text-primary" />
        </div>
        <h2 className="font-display text-3xl uppercase text-secondary mb-3">
          {bookingResult.status === "confirmed" ? "Booking Confirmed!" : "Request Received"}
        </h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          {bookingResult.message}
        </p>
        
        <div className="bg-muted/30 rounded-xl p-6 text-left max-w-md mx-auto space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Confirmation</span>
            <span className="font-mono font-semibold">{bookingResult.confirmationNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Service</span>
            <span className="font-medium">{serviceTypes.find(s => s.id === formData.serviceType)?.fullLabel}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Date</span>
            <span className="font-medium">{formData.pickupDate}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Time</span>
            <span className="font-medium">{formData.pickupTime}</span>
          </div>
          {bookingResult.promoApplied && (
            <div className="flex justify-between text-primary font-medium">
              <span>Promo Applied</span>
              <span>
                {bookingResult.promoApplied.type === "percentage" 
                  ? `${bookingResult.promoApplied.value}% off`
                  : `$${bookingResult.promoApplied.value} off`}
              </span>
            </div>
          )}
          {bookingResult.membershipApplied && (
            <div className="flex justify-between text-primary font-medium">
              <span>Membership Discount</span>
              <span>-${bookingResult.membershipApplied.value}</span>
            </div>
          )}
        </div>

        {bookingResult.trackingUrl && (
          <a
            href={bookingResult.trackingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-primary hover:underline"
          >
            <ExternalLink className="h-4 w-4" />
            Track Your Ride
          </a>
        )}

        {!bookingResult.membershipApplied && (
          <div className="mt-8 bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-xl p-6 text-center max-w-md mx-auto">
            <h3 className="font-semibold text-lg text-primary mb-2">Save 20% on all future rides!</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Join our membership program to unlock priority dispatch, 20% off every ride, and flexible cancellations.
            </p>
            <Link 
              href="/pricing" 
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              View Membership Options
            </Link>
          </div>
        )}

        <button
          onClick={resetForm}
          className="mt-8 w-full max-w-md mx-auto flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-medium hover:bg-secondary/90 transition-colors"
        >
          Book Another Ride
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    )
  }

  const mainSteps = [
    { num: 1, label: "Trip", icon: MapPin },
    { num: 2, label: "Contact", icon: User },
    { num: 3, label: "Review", icon: FileCheck },
  ]

  return (
    <div className="space-y-6">
      {/* Main stepper: Trip → Contact → Review */}
      <div className="flex items-center justify-center gap-0 mb-8">
        {mainSteps.map(({ num, label, icon: Icon }) => {
          const isActive = step === num
          const isPast = step > num
          return (
            <div key={num} className="flex items-center">
              <button
                type="button"
                onClick={() => num < step && setStep(num)}
                disabled={num > step}
                className={`flex flex-col items-center shrink-0 transition-all ${
                  num > step ? "cursor-default" : ""
                }`}
              >
                <span
                  className={`flex items-center justify-center w-10 h-10 rounded-full ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : isPast
                        ? "bg-primary/50 text-primary-foreground cursor-pointer hover:bg-primary/70"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className={`mt-1.5 text-xs font-medium ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                  {label}
                </span>
              </button>
              {num < 3 && (
                <div
                  className={`w-8 sm:w-12 h-0.5 mx-0.5 sm:mx-1 shrink-0 ${isPast ? "bg-primary/50" : "bg-muted"}`}
                  aria-hidden
                />
              )}
            </div>
          )
        })}
      </div>

      {/* Step 1: Trip Details (4 sub-steps) */}
      {step === 1 && (
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          {/* Sub-stepper: Step 1 of 4 */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    tripSubStep >= s ? "bg-primary" : "bg-muted"
                  }`}
                />
                {s < 4 && <div className={`w-4 h-0.5 mx-0.5 ${tripSubStep > s ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
            <span className="ml-2 text-xs text-muted-foreground">Step {tripSubStep} of 4</span>
          </div>

          {/* 1a: What type of ride? */}
          {tripSubStep === 1 && (
            <>
              <h3 className="text-lg font-semibold mb-1">What type of ride?</h3>
              <p className="text-sm text-muted-foreground mb-6">Choose the service that fits your trip.</p>
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {serviceTypes.map((type) => {
                  const Icon = type.icon
                  const isSelected = formData.serviceType === type.id
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => updateFormData("serviceType", type.id)}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                        isSelected
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-muted/50 text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {type.label}
                    </button>
                  )
                })}
              </div>
              <button
                onClick={() => setTripSubStep(2)}
                disabled={!formData.serviceType}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-medium hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <ArrowRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* 1b: When do you need it? */}
          {tripSubStep === 2 && (
            <>
              <h3 className="text-lg font-semibold mb-1">When do you need it?</h3>
              <p className="text-sm text-muted-foreground mb-6">Pickup date and time.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Pickup Date</div>
                  <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 rounded-xl">
                    <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
                    <input
                      type="date"
                      value={formData.pickupDate}
                      onChange={(e) => updateFormData("pickupDate", e.target.value)}
                      className="bg-transparent text-sm outline-none flex-1"
                    />
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Pickup Time</div>
                  <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 rounded-xl">
                    <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                    <input
                      type="time"
                      value={formData.pickupTime}
                      onChange={(e) => updateFormData("pickupTime", e.target.value)}
                      className="bg-transparent text-sm outline-none flex-1"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 mb-6">
                <Checkbox
                  id="roundTrip"
                  checked={formData.isRoundTrip}
                  onCheckedChange={(checked) => updateFormData("isRoundTrip", checked as boolean)}
                />
                <label htmlFor="roundTrip" className="text-sm cursor-pointer">
                  Round trip (I need a return ride)
                </label>
              </div>
              {formData.isRoundTrip && (
                <div className="mb-6">
                  <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Return Pickup Time</div>
                  <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 rounded-xl max-w-xs">
                    <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                    <input
                      type="time"
                      value={formData.returnTime}
                      onChange={(e) => updateFormData("returnTime", e.target.value)}
                      placeholder="Return time"
                      className="bg-transparent text-sm outline-none flex-1"
                    />
                  </div>
                </div>
              )}
              <div className="mb-6">
                <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-2">Trip Type</div>
                <div className="flex gap-3">
                  {tripTypes.map((type) => {
                    const isSelected = formData.tripType === type.id
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => updateFormData("tripType", type.id)}
                        className={`flex-1 px-4 py-3 rounded-full text-sm font-medium transition-colors ${
                          isSelected
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-muted/50 text-muted-foreground hover:bg-muted"
                        }`}
                      >
                        {type.label}
                        <span className="block text-xs font-normal opacity-70">{type.description}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setTripSubStep(1)}
                  className="px-6 py-4 border border-border rounded-full font-medium hover:bg-muted/50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setTripSubStep(3)}
                  disabled={
                    !formData.pickupDate ||
                    !formData.pickupTime ||
                    (formData.isRoundTrip && !formData.returnTime)
                  }
                  className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-medium hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </>
          )}

          {/* 1c: Where should we pick you up? */}
          {tripSubStep === 3 && (
            <>
              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => setTripSubStep(2)}
                  className="px-6 py-4 border border-border rounded-full font-medium hover:bg-muted/50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setTripSubStep(4)}
                  disabled={!pickupLocation}
                  className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-medium hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
              <h3 className="text-lg font-semibold mb-1">Where should we pick you up?</h3>
              <p className="text-sm text-muted-foreground mb-6">Start typing to search for an address.</p>
              <div className="relative z-20 space-y-4">
                <LocationSearchInput
                  label="Pickup Address"
                  placeholder="Search for pickup address..."
                  value={formData.pickupAddress}
                  onChange={handlePickupChange}
                />
                {pickupLocation && (
                  <div className="text-xs text-muted-foreground bg-muted/30 rounded-lg px-3 py-2">
                    Selected: {pickupLocation.address}
                  </div>
                )}
              </div>
            </>
          )}

          {/* 1d: Where are you going? */}
          {tripSubStep === 4 && (
            <>
              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => setTripSubStep(3)}
                  className="px-6 py-4 border border-border rounded-full font-medium hover:bg-muted/50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(2)}
                  disabled={!dropoffLocation}
                  className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-medium hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Contact Info
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
              <h3 className="text-lg font-semibold mb-1">Where are you going?</h3>
              <p className="text-sm text-muted-foreground mb-6">
                {isDestinationPrefilled 
                  ? "Your destination has been pre-selected. You can change it if needed."
                  : "Start typing to search for your destination."}
              </p>
              
              <div className="relative z-20 space-y-4">
                {/* Show locked card if destination is pre-filled */}
                {dropoffLocation && isDestinationPrefilled ? (
                  <div className="bg-primary/5 border-2 border-primary/20 rounded-xl p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-primary uppercase tracking-wider">
                            Pre-selected Destination
                          </span>
                          {formData.dropoffNotes && formData.dropoffNotes.startsWith("Destination: ") && (
                            <Badge variant="secondary" className="text-xs">
                              {formData.dropoffNotes.replace("Destination: ", "")}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm font-medium">{dropoffLocation.address}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formData.dropoffCity}, IL {formData.dropoffZip}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setDropoffLocation(null)
                        setIsDestinationPrefilled(false)
                        setFormData((prev) => ({
                          ...prev,
                          dropoffAddress: "",
                          dropoffCity: "",
                          dropoffZip: "",
                          dropoffNotes: "",
                          dropoffLat: null,
                          dropoffLng: null,
                        }))
                        setRouteInfo(null)
                        setFareBreakdown(null)
                      }}
                      className="text-sm text-primary hover:underline font-medium"
                    >
                      Change destination
                    </button>
                  </div>
                ) : (
                  /* Show normal search input if not pre-filled or user cleared it */
                  <LocationSearchInput
                    label="Dropoff Address"
                    placeholder="Search for destination..."
                    value={formData.dropoffAddress}
                    onChange={handleDropoffChange}
                  />
                )}
                
                {dropoffLocation && !isDestinationPrefilled && (
                  <div className="text-xs text-muted-foreground bg-muted/30 rounded-lg px-3 py-2">
                    Selected: {dropoffLocation.address}
                  </div>
                )}
                
                {/* Route Map - show for both modes */}
                {(pickupLocation || dropoffLocation) && (
                  <RouteMap
                    pickup={pickupLocation?.coordinates || null}
                    dropoff={dropoffLocation?.coordinates || null}
                    routeInfo={routeInfo}
                    className="h-[200px] mt-4"
                  />
                )}

                {/* Fare Estimate - show for both modes */}
                <FareEstimate
                  fareBreakdown={fareBreakdown}
                  distanceMiles={routeInfo?.distanceMiles || null}
                  durationMinutes={routeInfo?.durationMinutes || null}
                  isLoading={isCalculatingRoute}
                  className="mt-4"
                />
              </div>
            </>
          )}
        </div>
      )}

      {/* Step 2: Contact Info */}
      {step === 2 && (
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <h3 className="text-lg font-semibold mb-1">Contact Information</h3>
          <p className="text-sm text-muted-foreground mb-6">Who&apos;s riding and how can we reach you?</p>
          <h4 className="text-base font-semibold mb-4">Passenger Details</h4>
          
          {/* Passenger name row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">First Name</div>
              <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 rounded-xl">
                <User className="h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  placeholder="John"
                  value={formData.passengerFirstName}
                  onChange={(e) => updateFormData("passengerFirstName", e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Last Name</div>
              <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 rounded-xl">
                <input
                  type="text"
                  placeholder="Smith"
                  value={formData.passengerLastName}
                  onChange={(e) => updateFormData("passengerLastName", e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>
          </div>

          {/* Passenger contact row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div>
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Phone</div>
              <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 rounded-xl">
                <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  type="tel"
                  placeholder="(312) 555-0000"
                  value={formData.passengerPhone}
                  onChange={(e) => updateFormData("passengerPhone", e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Email (optional)</div>
              <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 rounded-xl">
                <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  type="email"
                  placeholder="john@example.com"
                  value={formData.passengerEmail}
                  onChange={(e) => updateFormData("passengerEmail", e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>
          </div>

          <h3 className="text-lg font-semibold mb-6">Your Details (Person Booking)</h3>
          
          {/* Booker row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">First Name</div>
              <input
                type="text"
                placeholder="Jane"
                value={formData.bookerFirstName}
                onChange={(e) => updateFormData("bookerFirstName", e.target.value)}
                className="w-full px-4 py-3 bg-muted/30 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Last Name</div>
              <input
                type="text"
                placeholder="Smith"
                value={formData.bookerLastName}
                onChange={(e) => updateFormData("bookerLastName", e.target.value)}
                className="w-full px-4 py-3 bg-muted/30 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Email</div>
              <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 rounded-xl">
                <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  type="email"
                  placeholder="jane@example.com"
                  value={formData.bookerEmail}
                  onChange={(e) => updateFormData("bookerEmail", e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Phone</div>
              <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 rounded-xl">
                <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  type="tel"
                  placeholder="(312) 555-0000"
                  value={formData.bookerPhone}
                  onChange={(e) => updateFormData("bookerPhone", e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mb-8">
            <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Relationship to Passenger</div>
            <Select 
              value={formData.bookerRelationship} 
              onValueChange={(v) => updateFormData("bookerRelationship", v)}
            >
              <SelectTrigger className="bg-muted/30 border-0 rounded-xl h-12">
                <SelectValue placeholder="Select relationship" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="self">Self (I am the passenger)</SelectItem>
                <SelectItem value="family">Family member</SelectItem>
                <SelectItem value="caregiver">Caregiver</SelectItem>
                <SelectItem value="case_manager">Case manager</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Assistance - pill toggles */}
          <div className="mb-6">
            <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-3">Assistance Needed</div>
            <div className="flex flex-wrap gap-2">
              {assistanceOptions.map((option) => {
                const isSelected = formData.assistance.includes(option.id)
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => toggleAssistance(option.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted/50 text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Special instructions */}
          <div className="mb-8">
            <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Special Instructions</div>
            <textarea
              placeholder="Any special requirements, mobility concerns, or instructions for the driver..."
              value={formData.specialInstructions}
              onChange={(e) => updateFormData("specialInstructions", e.target.value)}
              rows={3}
              className="w-full px-4 py-3 bg-muted/30 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 resize-none"
            />
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-4 border border-border rounded-full font-medium hover:bg-muted/50 transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={
                !formData.passengerFirstName || 
                !formData.passengerLastName ||
                !formData.passengerPhone ||
                !formData.bookerEmail
              }
              className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-medium hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Review Booking
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Review */}
      {step === 3 && (
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <h3 className="text-lg font-semibold mb-6">Review Your Booking</h3>

          {/* Error display */}
          {submitError && (
            <div className="p-4 bg-destructive/10 rounded-xl flex gap-3 mb-6">
              <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-destructive">Booking Failed</p>
                <p className="text-sm text-muted-foreground">{submitError}</p>
              </div>
            </div>
          )}

          {/* Summary */}
          <div className="bg-muted/30 rounded-xl p-6 mb-6">
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
              <div className="col-span-2 flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Trip details</span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-primary font-medium hover:underline text-xs"
                >
                  Edit trip details
                </button>
              </div>
              <div>
                <div className="text-muted-foreground mb-1">Service</div>
                <div className="font-medium">{serviceTypes.find(s => s.id === formData.serviceType)?.fullLabel}</div>
              </div>
              <div>
                <div className="text-muted-foreground mb-1">Date & Time</div>
                <div className="font-medium">{formData.pickupDate} at {formData.pickupTime}</div>
              </div>
              <div className="col-span-2">
                <div className="text-muted-foreground mb-1">Pickup</div>
                <div className="font-medium">{formData.pickupAddress}, {formData.pickupCity}, IL {formData.pickupZip}</div>
              </div>
              <div className="col-span-2">
                <div className="text-muted-foreground mb-1">Dropoff</div>
                <div className="font-medium">{formData.dropoffAddress}, {formData.dropoffCity}, IL {formData.dropoffZip}</div>
              </div>
              {formData.isRoundTrip && (
                <div>
                  <div className="text-muted-foreground mb-1">Return Time</div>
                  <div className="font-medium">{formData.returnTime}</div>
                </div>
              )}
              <div className="col-span-2 flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Contact info</span>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-primary font-medium hover:underline text-xs"
                >
                  Edit contact info
                </button>
              </div>
              <div>
                <div className="text-muted-foreground mb-1">Passenger</div>
                <div className="font-medium">{formData.passengerFirstName} {formData.passengerLastName}</div>
              </div>
              <div>
                <div className="text-muted-foreground mb-1">Phone</div>
                <div className="font-medium">{formData.passengerPhone}</div>
              </div>
              <div>
                <div className="text-muted-foreground mb-1">Contact Email</div>
                <div className="font-medium">{formData.bookerEmail}</div>
              </div>
              {formData.assistance.length > 0 && (
                <div className="col-span-2">
                  <div className="text-muted-foreground mb-1">Assistance</div>
                  <div className="font-medium">
                    {formData.assistance.map(a => assistanceOptions.find(o => o.id === a)?.label).join(", ")}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Promo code inline */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1">
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">Promo Code</div>
              <input
                type="text"
                placeholder="FIRST25"
                value={formData.promoCode}
                onChange={(e) => updateFormData("promoCode", e.target.value.toUpperCase())}
                className="w-full px-4 py-3 bg-muted/30 rounded-xl text-sm font-mono outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="text-xs text-muted-foreground pt-5">
              First-time? Use <span className="font-mono font-bold text-primary">FIRST25</span>
            </div>
          </div>

          {/* Fare Estimate on Review */}
          {fareBreakdown && (
            <FareEstimate
              fareBreakdown={fareBreakdown}
              distanceMiles={routeInfo?.distanceMiles || null}
              durationMinutes={routeInfo?.durationMinutes || null}
              className="mb-6"
            />
          )}

          {/* Payment info */}
          <div className="bg-muted/30 rounded-xl p-4 mb-8 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Payment:</span> Collected after your ride. We accept cash, cards, PayPal, CashApp, GooglePay, Zelle, and insurance.
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-4 border border-border rounded-full font-medium hover:bg-muted/50 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Booking
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
          </div>

          <p className="text-xs text-center text-muted-foreground mt-6">
            By submitting, you agree to our terms of service. We&apos;ll confirm within 30 minutes.
          </p>
        </div>
      )}
    </div>
  )
}
