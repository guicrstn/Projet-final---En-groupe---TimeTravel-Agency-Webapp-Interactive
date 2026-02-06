"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DestinationCard } from "@/components/destination-card"
import { destinations } from "@/lib/destinations"
import { Search } from "lucide-react"

const styleFilters = [
  { value: "all", label: "Tous les styles" },
  { value: "art-culture", label: "Art / Culture" },
  { value: "adventure-nature", label: "Aventure / Nature" },
  { value: "luxury-urban", label: "Luxe / Urbain" },
]

export default function DestinationsPage() {
  const [search, setSearch] = useState("")
  const [style, setStyle] = useState("all")

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      const matchesStyle = style === "all" || d.style === style
      const matchesSearch =
        !search ||
        d.title.toLowerCase().includes(search.toLowerCase()) ||
        d.era.toLowerCase().includes(search.toLowerCase()) ||
        d.tagline.toLowerCase().includes(search.toLowerCase())
      return matchesStyle && matchesSearch
    })
  }, [search, style])

  return (
    <div className="min-h-screen pt-24">
      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-copper">
            Catalogue
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-foreground md:text-5xl">
            <span className="text-balance">Nos destinations</span>
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Explorez notre selection de voyages temporels d'exception. Chaque epoque, une aventure unique.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher une destination..."
              className="border-border bg-card pl-10 text-foreground placeholder:text-muted-foreground"
              aria-label="Rechercher une destination"
            />
          </div>
          <Select value={style} onValueChange={setStyle}>
            <SelectTrigger
              className="w-full border-border bg-card text-foreground sm:w-56"
              aria-label="Filtrer par style"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card text-foreground">
              {styleFilters.map((f) => (
                <SelectItem key={f.value} value={f.value}>
                  {f.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <DestinationCard key={d.slug} destination={d} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg text-muted-foreground">
              Aucune destination ne correspond a votre recherche.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
