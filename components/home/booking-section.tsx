"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { destinations } from "@/lib/destinations"
import { FadeIn } from "@/components/motion"
import { Check, CalendarDays } from "lucide-react"

const interestOptions = [
  "Art & Culture",
  "Nature & Aventure",
  "Gastronomie",
  "Architecture",
  "Science",
  "Luxe",
]

interface FormData {
  destination: string
  startDate: string
  endDate: string
  travelers: string
  interests: string[]
  notes: string
}

export function BookingSection() {
  const [formData, setFormData] = useState<FormData>({
    destination: "",
    startDate: "",
    endDate: "",
    travelers: "",
    interests: [],
    notes: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  function toggleInterest(interest: string) {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {}

    if (!formData.destination) newErrors.destination = "Veuillez choisir une destination"
    if (!formData.startDate) newErrors.startDate = "Date de depart requise"
    if (!formData.endDate) newErrors.endDate = "Date de retour requise"
    if (formData.startDate && formData.endDate && formData.startDate >= formData.endDate) {
      newErrors.endDate = "La date de retour doit etre apres le depart"
    }
    if (!formData.travelers) {
      newErrors.travelers = "Nombre de voyageurs requis"
    } else if (Number(formData.travelers) < 1 || Number(formData.travelers) > 6) {
      newErrors.travelers = "Maximum 6 voyageurs"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
    }
  }

  if (submitted) {
    const dest = destinations.find((d) => d.slug === formData.destination)
    return (
      <section id="booking" className="relative bg-card py-24">
        <div className="mx-auto max-w-xl px-6">
          <div className="border border-copper/20 bg-background p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center bg-copper/10">
              <Check className="h-7 w-7 text-copper" />
            </div>
            <h3 className="mt-6 font-serif text-2xl font-bold text-foreground">
              Reservation confirmee !
            </h3>
            <p className="mt-3 text-muted-foreground">
              Merci pour votre demande. Voici le recapitulatif :
            </p>
            <div className="mt-6 w-full space-y-3 text-left text-sm">
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Destination</span>
                <span className="font-medium text-foreground">{dest?.title}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Dates</span>
                <span className="font-medium text-foreground">
                  {formData.startDate} au {formData.endDate}
                </span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Voyageurs</span>
                <span className="font-medium text-foreground">{formData.travelers}</span>
              </div>
              {formData.interests.length > 0 && (
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Interets</span>
                  <span className="font-medium text-foreground">
                    {formData.interests.join(", ")}
                  </span>
                </div>
              )}
              {formData.notes && (
                <div className="flex justify-between pb-2">
                  <span className="text-muted-foreground">Notes</span>
                  <span className="font-medium text-foreground">{formData.notes}</span>
                </div>
              )}
            </div>
            <Button
              onClick={() => {
                setSubmitted(false)
                setFormData({
                  destination: "",
                  startDate: "",
                  endDate: "",
                  travelers: "",
                  interests: [],
                  notes: "",
                })
              }}
              className="mt-8 bg-copper text-primary-foreground hover:bg-copper-light"
            >
              Nouvelle reservation
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="relative bg-card py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-12 md:flex-row">
          {/* Left: intro */}
          <div className="md:w-2/5">
            <FadeIn direction="left">
              <p className="text-sm font-semibold uppercase tracking-widest text-copper">Reservation</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
                <span className="text-balance">Planifiez votre voyage</span>
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                Remplissez le formulaire ci-contre pour demarrer votre aventure temporelle. Notre equipe vous contactera sous 24h.
              </p>
            </FadeIn>
          </div>

          {/* Right: form */}
          <div className="md:w-3/5">
            <form onSubmit={handleSubmit} className="space-y-6 border border-border bg-background p-8">
              {/* Destination */}
              <div className="space-y-2">
                <label htmlFor="destination" className="text-sm font-medium text-foreground">
                  Destination *
                </label>
                <Select
                  value={formData.destination}
                  onValueChange={(v) => setFormData((p) => ({ ...p, destination: v }))}
                >
                  <SelectTrigger
                    id="destination"
                    className="rounded-xl border-border/50 bg-card/60 text-foreground"
                  >
                    <SelectValue placeholder="Choisir une destination" />
                  </SelectTrigger>
                  <SelectContent className="bg-card text-foreground">
                    {destinations.map((d) => (
                      <SelectItem key={d.slug} value={d.slug}>
                        {d.title} - {d.era}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.destination && (
                  <p className="text-xs text-destructive">{errors.destination}</p>
                )}
              </div>

              {/* Dates */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="startDate" className="text-sm font-medium text-foreground">
                    Date de depart *
                  </label>
                  <div className="relative">
                    <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData((p) => ({ ...p, startDate: e.target.value }))}
                      className="rounded-xl border-border/50 bg-card/60 pl-10 text-foreground"
                    />
                  </div>
                  {errors.startDate && (
                    <p className="text-xs text-destructive">{errors.startDate}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label htmlFor="endDate" className="text-sm font-medium text-foreground">
                    Date de retour *
                  </label>
                  <div className="relative">
                    <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => setFormData((p) => ({ ...p, endDate: e.target.value }))}
                      className="rounded-xl border-border/50 bg-card/60 pl-10 text-foreground"
                    />
                  </div>
                  {errors.endDate && <p className="text-xs text-destructive">{errors.endDate}</p>}
                </div>
              </div>

              {/* Travelers */}
              <div className="space-y-2">
                <label htmlFor="travelers" className="text-sm font-medium text-foreground">
                  Nombre de voyageurs * (max 6)
                </label>
                <Input
                  id="travelers"
                  type="number"
                  min={1}
                  max={6}
                  value={formData.travelers}
                  onChange={(e) => setFormData((p) => ({ ...p, travelers: e.target.value }))}
                  placeholder="1"
                  className="rounded-xl border-border/50 bg-card/60 text-foreground"
                />
                {errors.travelers && (
                  <p className="text-xs text-destructive">{errors.travelers}</p>
                )}
              </div>

              {/* Interests */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Centres d'interet</label>
                <div className="flex flex-wrap gap-2">
                  {interestOptions.map((interest) => (
                    <Badge
                      key={interest}
                      variant={formData.interests.includes(interest) ? "default" : "outline"}
                      className={`cursor-pointer rounded-full px-3 py-1.5 transition-colors ${
                        formData.interests.includes(interest)
                      ? "bg-copper text-primary-foreground hover:bg-copper-light"
                      : "border-border text-muted-foreground hover:border-copper/50 hover:text-foreground"
                      }`}
                      onClick={() => toggleInterest(interest)}
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <label htmlFor="notes" className="text-sm font-medium text-foreground">
                  Notes ou demandes speciales
                </label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Decrivez vos attentes ou besoins particuliers..."
                  className="min-h-24 rounded-xl border-border/50 bg-card/60 text-foreground"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-copper text-lg font-semibold text-primary-foreground hover:bg-copper-light"
              >
                Confirmer la reservation
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
