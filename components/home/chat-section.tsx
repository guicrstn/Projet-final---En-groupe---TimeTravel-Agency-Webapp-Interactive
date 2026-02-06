"use client"

import { Bot, MessageCircle, Zap, Globe } from "lucide-react"
import { FadeIn } from "@/components/motion"

const features = [
  {
    icon: Bot,
    title: "Assistant IA dedie",
    description: "Notre chatbot connait chaque destination sur le bout des doigts.",
    step: "01",
  },
  {
    icon: Zap,
    title: "Reponses instantanees",
    description: "Obtenez des informations en temps reel sur les prix, itineraires et conditions.",
    step: "02",
  },
  {
    icon: Globe,
    title: "Recommandations personnalisees",
    description: "Decrivez vos envies et recevez une suggestion de destination sur mesure.",
    step: "03",
  },
]

export function ChatSection() {
  return (
    <section id="chat" className="relative bg-foreground py-24 text-background">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
            {/* Left: heading */}
            <div className="md:w-2/5">
              <p className="text-sm font-semibold uppercase tracking-widest text-copper-light">
                Assistant IA
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-background md:text-4xl">
                <span className="text-balance">
                  Votre conseiller temporel, disponible 24/7
                </span>
              </h2>
              <p className="mt-4 text-pretty text-background/60">
                Posez vos questions sur nos destinations, les tarifs ou les conditions de voyage.
                Notre assistant IA vous guide vers l'experience parfaite.
              </p>
              <div className="mt-8 flex items-center gap-2 text-sm text-background/50">
                <MessageCircle className="h-4 w-4 text-copper-light" />
                Cliquez sur le bouton en bas a droite pour commencer
              </div>
            </div>

            {/* Right: numbered features */}
            <div className="flex flex-col gap-8 md:w-1/2">
              {features.map((f) => (
                <div key={f.title} className="flex gap-5">
                  <span className="font-serif text-3xl font-bold text-copper-light/30">{f.step}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <f.icon className="h-5 w-5 text-copper-light" />
                      <h3 className="text-lg font-semibold text-background">{f.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-background/60">
                      {f.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
