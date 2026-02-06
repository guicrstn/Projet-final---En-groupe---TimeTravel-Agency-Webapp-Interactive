"use client"

import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, MapPin } from "lucide-react"
import type { Destination } from "@/lib/destinations"

interface DestinationCardProps {
  destination: Destination
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group block overflow-hidden border border-border bg-card transition-shadow duration-300 hover:shadow-lg"
    >
      {/* Card image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={destination.image || "/placeholder.svg"}
          alt={destination.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Era tag */}
        <div className="absolute top-3 right-3">
          <Badge className="bg-copper text-primary-foreground text-xs">
            <MapPin className="mr-1 h-3 w-3" />
            {destination.era}
          </Badge>
        </div>
      </div>

      <div className="flex flex-col p-6">
        <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-copper transition-colors">
          {destination.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {destination.tagline}
        </p>

        {/* Highlight chips */}
        <div className="mt-4 flex flex-wrap gap-2">
          {destination.highlights.map((h) => (
            <Badge
              key={h}
              variant="outline"
              className="border-border text-xs text-muted-foreground"
            >
              {h}
            </Badge>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="mt-5 flex items-center justify-between">
          <p className="text-sm font-bold text-copper">{destination.price}</p>
          <span className="flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-copper transition-colors">
            Details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  )
}
