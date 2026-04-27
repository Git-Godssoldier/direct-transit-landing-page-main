// Mapbox Directions API v5 client

import { MAPBOX_ACCESS_TOKEN, type Coordinates } from "./client"

export interface DirectionsRoute {
  distance: number // meters
  duration: number // seconds
  geometry: {
    type: "LineString"
    coordinates: [number, number][]
  }
}

export interface DirectionsResponse {
  code: string
  routes: DirectionsRoute[]
  waypoints: Array<{
    name: string
    location: [number, number]
  }>
}

export interface RouteInfo {
  distanceMeters: number
  distanceMiles: number
  durationSeconds: number
  durationMinutes: number
  geometry: DirectionsRoute["geometry"]
}

/**
 * Fetch driving directions between two points
 * Uses mapbox/driving profile for standard vehicle routing
 */
export async function getDirections(
  pickup: Coordinates,
  dropoff: Coordinates
): Promise<RouteInfo | null> {
  const profile = "mapbox/driving"
  const coords = `${pickup.lng},${pickup.lat};${dropoff.lng},${dropoff.lat}`
  
  const url = new URL(
    `https://api.mapbox.com/directions/v5/${profile}/${coords}`
  )
  url.searchParams.set("geometries", "geojson")
  url.searchParams.set("overview", "full")
  url.searchParams.set("access_token", MAPBOX_ACCESS_TOKEN)

  try {
    const response = await fetch(url.toString())
    
    if (!response.ok) {
      console.error("Directions API error:", response.status, response.statusText)
      return null
    }

    const data: DirectionsResponse = await response.json()

    if (data.code !== "Ok" || !data.routes || data.routes.length === 0) {
      console.error("No routes found:", data.code)
      return null
    }

    const route = data.routes[0]
    const distanceMiles = route.distance / 1609.34
    const durationMinutes = Math.round(route.duration / 60)

    return {
      distanceMeters: route.distance,
      distanceMiles: Math.round(distanceMiles * 100) / 100,
      durationSeconds: route.duration,
      durationMinutes,
      geometry: route.geometry,
    }
  } catch (error) {
    console.error("Failed to fetch directions:", error)
    return null
  }
}

/**
 * Server-side validation of distance
 * Re-fetches directions to prevent client-side manipulation
 */
export async function validateDistance(
  pickup: Coordinates,
  dropoff: Coordinates,
  claimedDistanceMiles: number,
  tolerancePercent: number = 10
): Promise<{ valid: boolean; actualMiles: number }> {
  const route = await getDirections(pickup, dropoff)
  
  if (!route) {
    return { valid: false, actualMiles: 0 }
  }

  const difference = Math.abs(route.distanceMiles - claimedDistanceMiles)
  const tolerance = claimedDistanceMiles * (tolerancePercent / 100)
  
  return {
    valid: difference <= tolerance,
    actualMiles: route.distanceMiles,
  }
}
