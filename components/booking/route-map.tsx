"use client"

import { useEffect, useRef, useState } from "react"
import { MAPBOX_ACCESS_TOKEN, CHICAGO_CENTER, MAP_STYLE, type Coordinates } from "@/lib/mapbox/client"
import type { RouteInfo } from "@/lib/mapbox/directions"

interface RouteMapProps {
  pickup: Coordinates | null
  dropoff: Coordinates | null
  routeInfo: RouteInfo | null
  className?: string
}

export function RouteMap({ pickup, dropoff, routeInfo, className = "" }: RouteMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<any>(null)
  const pickupMarker = useRef<any>(null)
  const dropoffMarker = useRef<any>(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || map.current) return

    const initMap = async () => {
      const mapboxgl = (await import("mapbox-gl")).default
      // CSS is imported globally in app/globals.css

      mapboxgl.accessToken = MAPBOX_ACCESS_TOKEN

      map.current = new mapboxgl.Map({
        container: mapContainer.current!,
        style: MAP_STYLE,
        center: [CHICAGO_CENTER.lng, CHICAGO_CENTER.lat],
        zoom: 10,
        cooperativeGestures: true,
      })

      map.current.addControl(new mapboxgl.NavigationControl(), "top-right")

      map.current.on("load", () => {
        setMapLoaded(true)
      })
    }

    initMap()

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [])

  // Update markers and route
  useEffect(() => {
    if (!map.current || !mapLoaded) return

    const updateMap = async () => {
      const mapboxgl = (await import("mapbox-gl")).default

      // Update pickup marker
      if (pickup) {
        if (!pickupMarker.current) {
          const el = document.createElement("div")
          el.className = "pickup-marker"
          el.innerHTML = `
            <div style="
              width: 24px;
              height: 24px;
              background: #22c55e;
              border: 3px solid white;
              border-radius: 50%;
              box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            "></div>
          `
          pickupMarker.current = new mapboxgl.Marker(el)
        }
        pickupMarker.current.setLngLat([pickup.lng, pickup.lat]).addTo(map.current)
      } else if (pickupMarker.current) {
        pickupMarker.current.remove()
      }

      // Update dropoff marker
      if (dropoff) {
        if (!dropoffMarker.current) {
          const el = document.createElement("div")
          el.className = "dropoff-marker"
          el.innerHTML = `
            <div style="
              width: 24px;
              height: 24px;
              background: #ef4444;
              border: 3px solid white;
              border-radius: 50%;
              box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            "></div>
          `
          dropoffMarker.current = new mapboxgl.Marker(el)
        }
        dropoffMarker.current.setLngLat([dropoff.lng, dropoff.lat]).addTo(map.current)
      } else if (dropoffMarker.current) {
        dropoffMarker.current.remove()
      }

      // Update route line
      if (routeInfo?.geometry) {
        const routeSource = map.current.getSource("route")
        const routeData = {
          type: "Feature" as const,
          properties: {},
          geometry: routeInfo.geometry,
        }

        if (routeSource) {
          routeSource.setData(routeData)
        } else {
          map.current.addSource("route", {
            type: "geojson",
            data: routeData,
          })

          map.current.addLayer({
            id: "route-line",
            type: "line",
            source: "route",
            layout: {
              "line-join": "round",
              "line-cap": "round",
            },
            paint: {
              "line-color": "#3b82f6",
              "line-width": 5,
              "line-opacity": 0.8,
            },
          })
        }

        // Fit bounds to show entire route
        if (pickup && dropoff) {
          const bounds = new mapboxgl.LngLatBounds()
          routeInfo.geometry.coordinates.forEach((coord) => {
            bounds.extend(coord as [number, number])
          })
          map.current.fitBounds(bounds, {
            padding: { top: 50, bottom: 50, left: 50, right: 50 },
            maxZoom: 14,
          })
        }
      } else {
        // Remove route if no route info
        if (map.current.getLayer("route-line")) {
          map.current.removeLayer("route-line")
        }
        if (map.current.getSource("route")) {
          map.current.removeSource("route")
        }

        // Fit to markers if only one or both exist
        if (pickup && dropoff) {
          const bounds = new mapboxgl.LngLatBounds()
          bounds.extend([pickup.lng, pickup.lat])
          bounds.extend([dropoff.lng, dropoff.lat])
          map.current.fitBounds(bounds, {
            padding: { top: 50, bottom: 50, left: 50, right: 50 },
            maxZoom: 14,
          })
        } else if (pickup) {
          map.current.flyTo({ center: [pickup.lng, pickup.lat], zoom: 14 })
        } else if (dropoff) {
          map.current.flyTo({ center: [dropoff.lng, dropoff.lat], zoom: 14 })
        }
      }
    }

    updateMap()
  }, [pickup, dropoff, routeInfo, mapLoaded])

  return (
    <div className={`relative rounded-xl overflow-hidden ${className}`}>
      <div ref={mapContainer} className="w-full h-full min-h-[200px]" />
      {!mapLoaded && (
        <div className="absolute inset-0 bg-muted/50 flex items-center justify-center">
          <div className="text-sm text-muted-foreground">Loading map...</div>
        </div>
      )}
      {/* Legend */}
      {(pickup || dropoff) && (
        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 text-xs shadow-sm">
          <div className="flex items-center gap-4">
            {pickup && (
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-white shadow-sm" />
                <span>Pickup</span>
              </div>
            )}
            {dropoff && (
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500 border-2 border-white shadow-sm" />
                <span>Dropoff</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
