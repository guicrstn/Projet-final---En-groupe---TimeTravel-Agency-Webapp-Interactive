"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { DestinationCard } from "@/components/destination-card"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion"
import { destinations } from "@/lib/destinations"
import { ArrowRight } from "lucide-react"

export function DestinationsPreview() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-copper">
              Destinations
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
              <span className="text-balance">Explorez les epoques</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Chaque epoque offre une experience unique. Decouvrez nos voyages soigneusement concus.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <StaggerItem key={destination.slug}>
              <DestinationCard destination={destination} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 text-center">
          <Button
            asChild
            variant="outline"
            className="border-copper text-copper hover:bg-copper hover:text-primary-foreground bg-transparent"
          >
            <Link href="/destinations">
              Toutes les destinations
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
