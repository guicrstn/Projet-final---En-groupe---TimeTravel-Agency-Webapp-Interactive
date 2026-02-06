"use client"

import React from "react"
import { use, useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getDestinationBySlug, destinations } from "@/lib/destinations"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { VideoHero } from "@/components/video-hero"
import {
  ArrowLeft,
  Clock,
  Users,
  Zap,
  Sun,
  CalendarDays,
  Check,
  MapPin,
} from "lucide-react"

interface FormData {
  destination: string
  startDate: string
  endDate: string
  travelers: string
  notes: string
}

export default function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const destination = getDestinationBySlug(slug)

  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingSubmitted, setBookingSubmitted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    destination: slug,
    startDate: "",
    endDate: "",
    travelers: "",
    notes: "",
  })

  if (!destination) {
    notFound()
  }

  const quickFacts = [
    { icon: Clock, label: "Duree", value: destination.duration },
    { icon: Users, label: "Ideal pour", value: destination.bestFor },
    { icon: Zap, label: "Intensite", value: destination.intensity },
    { icon: Sun, label: "Saison recommandee", value: destination.season },
  ]

  function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault()
    setBookingSubmitted(true)
  }

  return (
    <div className="min-h-screen">
      {/* Full-width video hero */}
      <VideoHero destination={destination} />

      <div className="mx-auto max-w-5xl px-6 py-12">
        {/* Back link */}
        <Link
          href="/destinations"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-copper"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux destinations
        </Link>

        {/* Quick facts */}
        <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {quickFacts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col items-center border border-border bg-card p-5 text-center"
            >
              <fact.icon className="h-5 w-5 text-copper" />
              <p className="mt-2 text-xs text-muted-foreground">{fact.label}</p>
              <p className="mt-1 text-sm font-medium text-foreground">{fact.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="apercu" className="mb-12">
          <TabsList className="mb-6 w-full justify-start bg-secondary">
            <TabsTrigger
              value="apercu"
              className="rounded-lg text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground"
            >
              Apercu
            </TabsTrigger>
            <TabsTrigger
              value="itineraire"
              className="rounded-lg text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground"
            >
              Itineraire
            </TabsTrigger>
            <TabsTrigger
              value="infos"
              className="rounded-lg text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground"
            >
              Infos pratiques
            </TabsTrigger>
            <TabsTrigger
              value="tarifs"
              className="rounded-lg text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground"
            >
              Tarifs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="apercu" className="space-y-6">
            <div className="border border-border bg-card p-6 md:p-8">
              <h3 className="mb-4 font-serif text-xl font-bold text-foreground">Description</h3>
              <p className="leading-relaxed text-muted-foreground">{destination.description}</p>
            </div>
            <div className="border border-border bg-card p-6 md:p-8">
              <h3 className="mb-4 font-serif text-xl font-bold text-foreground">Activites incluses</h3>
              <ul className="space-y-3">
                {destination.activities.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="itineraire">
            <div className="space-y-4">
              {destination.itinerary.map((day, i) => (
                <div
                  key={i}
                  className="border border-border bg-card p-6"
                >
                  <p className="leading-relaxed text-muted-foreground">{day}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="infos">
            <div className="border border-border bg-card p-6 md:p-8">
              <h3 className="mb-4 font-serif text-xl font-bold text-foreground">
                Informations pratiques
              </h3>
              <ul className="space-y-3">
                {destination.practicalInfo.map((info) => (
                  <li key={info} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    {info}
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="tarifs">
            <div className="border border-border bg-card p-6 md:p-8">
              <h3 className="mb-4 font-serif text-xl font-bold text-foreground">Tarification</h3>
              <p className="text-3xl font-bold text-copper">{destination.price}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Comprend le transport temporel aller-retour, l'hebergement d'epoque premium,
                les guides experts certifies, l'equipement temporel complet et l'assurance premium.
              </p>
              <div className="mt-6 rounded-xl bg-copper/5 p-4">
                <p className="text-sm font-medium text-foreground">Ce qui est inclus :</p>
                <ul className="mt-2 space-y-1.5">
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-3.5 w-3.5 text-copper" />
                    Transport temporel securise
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-3.5 w-3.5 text-copper" />
                    Hebergement premium d'epoque
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-3.5 w-3.5 text-copper" />
                    Guide expert dedie
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-3.5 w-3.5 text-copper" />
                    Tenue d'epoque sur mesure
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-3.5 w-3.5 text-copper" />
                    Assurance temporelle premium
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Book CTA */}
        <div className="flex justify-center">
          <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
            <DialogTrigger asChild>
              <Button
                size="lg"
                className="bg-copper px-10 text-lg font-semibold text-primary-foreground hover:bg-copper-light"
              >
                Reserver ce voyage
              </Button>
            </DialogTrigger>
            <DialogContent className="border-border bg-card text-foreground sm:max-w-lg">
              <DialogHeader>
                <DialogTitle className="font-serif text-xl text-foreground">
                  {bookingSubmitted
                    ? "Reservation confirmee !"
                    : `Reserver : ${destination.title}`}
                </DialogTitle>
              </DialogHeader>

              {bookingSubmitted ? (
                <div className="flex flex-col items-center py-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-copper/10">
                    <Check className="h-7 w-7 text-copper" />
                  </div>
                  <p className="mt-4 text-muted-foreground">
                    Merci ! Votre demande de reservation pour {destination.title} a ete enregistree.
                    Notre equipe vous contactera sous 24h.
                  </p>
                  <Button
                    onClick={() => {
                      setBookingSubmitted(false)
                      setBookingOpen(false)
                    }}
                    className="mt-6 bg-copper text-primary-foreground hover:bg-copper-light"
                  >
                    Fermer
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Destination</label>
                    <Select value={formData.destination} disabled>
                      <SelectTrigger className="border-border bg-secondary text-foreground">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-card text-foreground">
                        {destinations.map((d) => (
                          <SelectItem key={d.slug} value={d.slug}>
                            {d.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Depart</label>
                      <div className="relative">
                        <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          type="date"
                          required
                          value={formData.startDate}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, startDate: e.target.value }))
                          }
                          className="border-border bg-secondary pl-10 text-foreground"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Retour</label>
                      <div className="relative">
                        <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          type="date"
                          required
                          value={formData.endDate}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, endDate: e.target.value }))
                          }
                          className="border-border bg-secondary pl-10 text-foreground"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Voyageurs (max 6)</label>
                    <Input
                      type="number"
                      min={1}
                      max={6}
                      required
                      value={formData.travelers}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, travelers: e.target.value }))
                      }
                      placeholder="1"
                      className="border-border bg-secondary text-foreground"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Notes</label>
                    <Textarea
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, notes: e.target.value }))
                      }
                      placeholder="Demandes speciales..."
                      className="min-h-20 border-border bg-secondary text-foreground"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-copper text-primary-foreground hover:bg-copper-light"
                  >
                    Confirmer la reservation
                  </Button>
                </form>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  )
}
