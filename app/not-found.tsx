import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Phone, MapPin } from "lucide-react"

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center bg-background px-4 py-16">
      <div className="max-w-md text-center space-y-6">
        <div className="space-y-2">
          <p className="text-6xl font-serif text-primary">404</p>
          <h1 className="font-serif text-2xl font-semibold">Page Not Found</h1>
          <p className="text-muted-foreground">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved or doesn&apos;t exist.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild>
            <Link href="/" className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              Go Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/book" className="flex items-center gap-2">
              Book a Ride
            </Link>
          </Button>
        </div>
        <div className="pt-6 border-t text-sm text-muted-foreground space-y-2">
          <p className="font-medium text-foreground">Need help?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+18886516944" className="flex items-center justify-center gap-2 hover:text-primary">
              <Phone className="h-4 w-4" />
              (888) 651-6944
            </a>
            <Link href="/locations" className="flex items-center justify-center gap-2 hover:text-primary">
              <MapPin className="h-4 w-4" />
              Service Areas
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
