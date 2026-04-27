"use client"

// #region agent log - Module evaluation marker
const __DEBUG_MARKER__ = "DYNAMIC_IMPORT_V2"
if (typeof window !== "undefined") {
  fetch('http://127.0.0.1:7249/ingest/a4da98b3-5420-4e99-a86f-cd716344e87f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'location-search-input.tsx:6',message:'Module evaluated on CLIENT',data:{marker:__DEBUG_MARKER__,hasWindow:true},timestamp:Date.now(),sessionId:'debug-session',hypothesisId:'H5'})}).catch(()=>{});
}
// #endregion

import { useCallback, useState, useEffect } from "react"
import { MapPin } from "lucide-react"
import { MAPBOX_ACCESS_TOKEN, type LocationData } from "@/lib/mapbox/client"
import { SEARCH_BOX_OPTIONS, getSearchBoxTheme } from "@/lib/mapbox/searchbox-theme"

interface LocationSearchInputProps {
  label: string
  placeholder?: string
  value: string
  onChange: (location: LocationData | null) => void
  disabled?: boolean
  className?: string
}

export function LocationSearchInput({
  label,
  placeholder = "Enter address",
  value,
  onChange,
  disabled = false,
  className = "",
}: LocationSearchInputProps) {
  const [SearchBox, setSearchBox] = useState<any>(null)
  const [isClient, setIsClient] = useState(false)

  // Dynamically import SearchBox only on client
  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7249/ingest/a4da98b3-5420-4e99-a86f-cd716344e87f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'location-search-input.tsx:useEffect',message:'useEffect triggered - starting dynamic import',data:{marker:__DEBUG_MARKER__},timestamp:Date.now(),sessionId:'debug-session',hypothesisId:'H5'})}).catch(()=>{});
    // #endregion
    setIsClient(true)
    import("@mapbox/search-js-react").then((mod) => {
      // #region agent log
      fetch('http://127.0.0.1:7249/ingest/a4da98b3-5420-4e99-a86f-cd716344e87f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'location-search-input.tsx:import-success',message:'Dynamic import SUCCESS',data:{hasSearchBox:!!mod.SearchBox},timestamp:Date.now(),sessionId:'debug-session',hypothesisId:'H5'})}).catch(()=>{});
      // #endregion
      setSearchBox(() => mod.SearchBox)
    }).catch((err) => {
      // #region agent log
      fetch('http://127.0.0.1:7249/ingest/a4da98b3-5420-4e99-a86f-cd716344e87f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'location-search-input.tsx:import-error',message:'Dynamic import FAILED',data:{error:String(err)},timestamp:Date.now(),sessionId:'debug-session',hypothesisId:'H5'})}).catch(()=>{});
      // #endregion
      console.error("Failed to load SearchBox:", err)
    })
  }, [])

  const handleRetrieve = useCallback(
    (res: any) => {
      if (res.features && res.features.length > 0) {
        const feature = res.features[0]
        const [lng, lat] = feature.geometry.coordinates
        const address = feature.properties.full_address || feature.properties.name || ""
        
        onChange({
          coordinates: { lng, lat },
          address,
          placeName: feature.properties.name,
        })
      }
    },
    [onChange]
  )

  const handleClear = useCallback(() => {
    onChange(null)
  }, [onChange])

  return (
    <div className={`relative ${className}`}>
      <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
        {label}
      </div>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <MapPin className="h-4 w-4 text-muted-foreground" />
        </div>
        {!isClient || !SearchBox || !MAPBOX_ACCESS_TOKEN ? (
          // Loading placeholder while SearchBox loads or token is missing
          <input
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange({
              coordinates: { lng: -87.6298, lat: 41.8781 }, // Default Chicago coordinates for dev fallback
              address: e.target.value,
              placeName: e.target.value,
            })}
            disabled={disabled}
            className="w-full pl-10 pr-4 py-3 bg-muted/30 rounded-xl text-sm outline-none text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/20 transition-all"
          />
        ) : (
          <SearchBox
            accessToken={MAPBOX_ACCESS_TOKEN}
            options={SEARCH_BOX_OPTIONS}
            value={value}
            onRetrieve={handleRetrieve}
            onClear={handleClear}
            placeholder={placeholder}
            theme={getSearchBoxTheme("form")}
          />
        )}
      </div>
    </div>
  )
}
