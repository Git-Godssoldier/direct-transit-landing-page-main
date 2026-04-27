"use client"

import { DollarSign, Clock, MapPin, Info } from "lucide-react"
import { type FareBreakdown, formatFare } from "@/lib/mapbox/fare-calculator"
import { formatDistance, formatDuration } from "@/lib/mapbox/client"
import Link from "next/link"

interface FareEstimateProps {
  fareBreakdown: FareBreakdown | null
  distanceMiles: number | null
  durationMinutes: number | null
  isLoading?: boolean
  className?: string
}

export function FareEstimate({
  fareBreakdown,
  distanceMiles,
  durationMinutes,
  isLoading = false,
  className = "",
}: FareEstimateProps) {
  if (isLoading) {
    return (
      <div className={`bg-muted/30 rounded-xl p-4 ${className}`}>
        <div className="flex items-center gap-2 text-muted-foreground">
          <div className="h-4 w-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Calculating fare...</span>
        </div>
      </div>
    )
  }

  if (!fareBreakdown || distanceMiles === null || durationMinutes === null) {
    return (
      <div className={`bg-muted/30 rounded-xl p-4 ${className}`}>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Info className="h-4 w-4" />
          <span className="text-sm">Enter pickup and dropoff locations to see fare estimate</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-xl p-4 ${className}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
            Estimated Fare
          </div>
          <div className="text-3xl font-bold text-primary">
            {formatFare(fareBreakdown.total)}
          </div>
        </div>
        <DollarSign className="h-8 w-8 text-primary/30" />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span>{formatDistance(distanceMiles)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span>{formatDuration(durationMinutes)}</span>
        </div>
      </div>

      <div className="border-t border-primary/10 pt-3 space-y-1.5 text-xs text-muted-foreground">
        <div className="flex justify-between">
          <span>Base fare ({fareBreakdown.includedMiles} mi included)</span>
          <span className="font-medium text-foreground">{formatFare(fareBreakdown.baseFare)}</span>
        </div>
        {fareBreakdown.extraMiles > 0 && (
          <div className="flex justify-between">
            <span>
              Extra mileage ({fareBreakdown.extraMiles.toFixed(1)} mi × ${fareBreakdown.perMileRate}/mi)
            </span>
            <span className="font-medium text-foreground">{formatFare(fareBreakdown.mileageCharge)}</span>
          </div>
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-primary/10">
        <div className="bg-primary/5 rounded-lg p-2.5 flex items-center justify-between">
          <span className="text-xs font-medium text-primary">
            Members save 20% on all rides
          </span>
          <Link 
            href="/membership/senior-saver" 
            target="_blank"
            className="text-xs font-semibold text-secondary hover:underline"
          >
            Learn More →
          </Link>
        </div>
        <div className="mt-2 text-[10px] text-muted-foreground">
          Final fare may vary based on wait times and route changes. Payment collected after your ride.
        </div>
      </div>
    </div>
  )
}
