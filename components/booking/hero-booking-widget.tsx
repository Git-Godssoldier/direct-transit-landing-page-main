"use client"

import { useState, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { 
  Calendar, 
  MapPin, 
  Users, 
  Search,
  Shield,
  Clock,
  Star,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { bookingServiceTypes } from "@/lib/booking-constants"
import { MAPBOX_ACCESS_TOKEN } from "@/lib/mapbox/client"
import { SEARCH_BOX_OPTIONS, getSearchBoxTheme } from "@/lib/mapbox/searchbox-theme"

const trustCallouts = [
  { icon: Clock, label: "Same-day booking" },
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Star, label: "4.9 Star Rating" },
]

export function HeroBookingWidget() {
  const router = useRouter()
  const [serviceType, setServiceType] = useState("medical")
  const [pickup, setPickup] = useState("")
  const [pickupDate, setPickupDate] = useState("")
  const [returnDate, setReturnDate] = useState("")
  const [passengers, setPassengers] = useState("1")
  const [SearchBox, setSearchBox] = useState<any>(null)

  // Dynamically import SearchBox only on client to avoid SSR issues
  useEffect(() => {
    import("@mapbox/search-js-react").then((mod) => {
      setSearchBox(() => mod.SearchBox)
    })
  }, [])

  const handlePickupRetrieve = useCallback((res: any) => {
    if (res.features && res.features.length > 0) {
      const feature = res.features[0]
      const address = feature.properties.full_address || feature.properties.name || ""
      setPickup(address)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const params = new URLSearchParams()
    if (serviceType) params.set("serviceType", serviceType)
    if (pickup) params.set("pickup", pickup)
    if (pickupDate) params.set("date", pickupDate)
    if (returnDate) params.set("returnDate", returnDate)
    if (passengers && passengers !== "1") params.set("passengers", passengers)
    
    const queryString = params.toString()
    router.push(`/book${queryString ? `?${queryString}` : ""}`)
  }

  return (
    <div className="w-full max-w-5xl relative z-20">
      {/* Main booking card: fixed WHERE column width + theme input truncation prevent growth; no overflow-hidden so dropdown can show */}
      <div className="bg-white rounded-2xl shadow-xl p-4">
        {/* Service type tabs */}
        <div className="flex justify-center gap-1 mb-4">
          {bookingServiceTypes.map((type) => {
            const Icon = type.icon
            const isSelected = serviceType === type.id
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => setServiceType(type.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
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

        {/* Horizontal input row */}
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col md:flex-row items-center gap-0 bg-muted/30 rounded-2xl md:rounded-full p-1.5">
            {/* Where - Mapbox SearchBox: fixed width so card doesn't grow; no overflow-hidden so dropdown can show */}
            <div className="w-full md:w-72 md:min-w-0 md:max-w-[18rem] shrink-0 px-2 py-1 border-b md:border-b-0 md:border-r border-border/50">
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-0.5 px-2">Where</div>
              <div className="relative min-w-0 w-full" style={{ maxWidth: '100%' }}>
                <div className="absolute left-2 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                </div>
                {!SearchBox || !MAPBOX_ACCESS_TOKEN ? (
                  <input
                    type="text"
                    placeholder="Search pickup location"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full min-w-0 pl-8 pr-4 py-2 bg-transparent rounded-lg text-sm outline-none text-foreground placeholder:text-muted-foreground"
                  />
                ) : (
                  <SearchBox
                    accessToken={MAPBOX_ACCESS_TOKEN}
                    options={SEARCH_BOX_OPTIONS}
                    value={pickup}
                    onRetrieve={handlePickupRetrieve}
                    placeholder="Search pickup location"
                    theme={getSearchBoxTheme("hero")}
                  />
                )}
              </div>
            </div>

            {/* Date */}
            <div className="w-full md:w-auto px-4 py-2 border-b md:border-b-0 md:border-r border-border/50">
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-0.5">Date</div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="bg-transparent text-sm text-foreground outline-none w-full md:w-28"
                />
              </div>
            </div>

            {/* Return */}
            <div className="w-full md:w-auto px-4 py-2 border-b md:border-b-0 md:border-r border-border/50">
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-0.5">Return</div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="bg-transparent text-sm text-foreground outline-none w-full md:w-28"
                />
              </div>
            </div>

            {/* Passengers */}
            <div className="w-full md:w-auto px-4 py-2 mb-2 md:mb-0">
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-0.5">Passengers</div>
              <Select value={passengers} onValueChange={setPassengers}>
                <SelectTrigger className="h-auto min-h-9 w-full min-w-22 border-0 bg-transparent px-2 py-1.5 text-sm font-normal shadow-none hover:bg-muted/50 focus:ring-0 [&>span]:line-clamp-1">
                  <Users className="h-4 w-4 text-muted-foreground shrink-0 mr-1.5" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Guest</SelectItem>
                  <SelectItem value="2">2 Guests</SelectItem>
                  <SelectItem value="3">3 Guests</SelectItem>
                  <SelectItem value="4">4 Guests</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Search button */}
            <button
              type="submit"
              className="w-full md:shrink-0 md:w-12 h-12 rounded-xl md:rounded-full bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center transition-colors"
            >
              <Search className="h-5 w-5 mr-2 md:mr-0" />
              <span className="md:hidden font-medium">Search Rides</span>
            </button>
          </div>
        </form>
      </div>

      {/* Trust callouts */}
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        {trustCallouts.map((callout, index) => {
          const Icon = callout.icon
          return (
            <div
              key={index}
              className="inline-flex items-center gap-2 px-5 py-3 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
            >
              <Icon className="h-4 w-4" />
              {callout.label}
            </div>
          )
        })}
      </div>
    </div>
  )
}
