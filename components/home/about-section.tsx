"use client"

import { FadeIn } from "@/components/motion"
import { Compass, Clock, ShieldCheck } from "lucide-react"

const values = [
  {
    icon: Compass,
    title: "Exploration sans limites",
    description:
      "Nous ouvrons les portes de toutes les epoques. De la prehistoire aux grandes revolutions, chaque voyage est une immersion totale.",
  },
  {
    icon: Clock,
    title: "Excellence temporelle",
    description:
      "Notre technologie de pointe garantit des deplacements fluides et precis, avec un confort digne des plus grands palaces.",
  },
  {
    icon: ShieldCheck,
    title: "Securite absolue",
    description:
      "Chaque voyageur est protege par notre bouclier temporel brevete et accompagne par des guides certifies.",
  },
]

export function AboutSection() {
  return (
    <section className="relative bg-card py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-16 md:flex-row md:items-start">
          {/* Left: heading block */}
          <FadeIn direction="left" className="md:w-2/5">
            <p className="text-sm font-semibold uppercase tracking-widest text-copper">
              Notre mission
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
              <span className="text-balance">
                Rendre l'Histoire accessible, en toute elegance
              </span>
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Chrono Voyages est nee d'une vision : permettre a chacun de vivre l'Histoire de
              l'interieur, avec le confort et la securite du XXIe siecle.
            </p>
          </FadeIn>

          {/* Right: values list */}
          <FadeIn direction="right" delay={0.2} className="flex flex-col gap-8 md:w-3/5">
            {values.map((value, i) => (
              <div key={value.title} className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-copper/10">
                  <value.icon className="h-6 w-6 text-copper" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                  {i < values.length - 1 && (
                    <div className="mt-8 border-b border-border" />
                  )}
                </div>
              </div>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
