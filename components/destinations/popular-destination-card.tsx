import Link from "next/link"
import Image from "next/image"
import { MapPin, Star, ArrowRight, Building2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Location } from "@/lib/locations"

interface PopularDestinationCardProps {
  location: Location
  index?: number
}

export function PopularDestinationCard({ location }: PopularDestinationCardProps) {
  // Use location-specific images (most are .jpg, orland-park is .png)
  const extension = location.slug === "orland-park" ? "png" : "jpg"
  const imageSrc = `/images/location-${location.slug}.${extension}`

  return (
    <Link href={`/locations/${location.slug}`} className="group block min-w-[280px] sm:min-w-[320px]">
      <Card className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300">
        <div className="relative aspect-4/3">
          <Image
            src={imageSrc}
            alt={location.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            <span className="text-xs font-bold text-secondary">4.9</span>
          </div>
        </div>
        <CardContent className="p-5">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-display text-xl uppercase text-secondary tracking-tight group-hover:text-primary transition-colors">
              {location.name}
            </h3>
          </div>
          
          <div className="flex items-center gap-1.5 text-muted-foreground mb-4">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            <span className="text-sm font-medium">{location.county}</span>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-4 mt-auto">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium text-muted-foreground">
                {location.nearbyHospitals.length} Hubs Served
              </span>
            </div>
            <div className="w-8 h-8 rounded-full bg-muted group-hover:bg-primary group-hover:text-primary-foreground flex items-center justify-center transition-all">
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
