"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Sparkles, Shield, Users, ArrowDown } from "lucide-react"

const stats = [
  { value: "99,97%", label: "Taux de securite", icon: Shield },
  { value: "3", label: "Destinations uniques", icon: Sparkles },
  { value: "24/7", label: "Guides experts", icon: Users },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle, hsl(28 70% 55%) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start gap-16 px-6 pb-20 pt-32 md:flex-row md:items-center md:pt-40">
        {/* Left: text content */}
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-copper">
              Voyage temporel de luxe
            </p>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
              <span className="text-balance">
                Explorez les epoques,{" "}
                <span className="text-copper">vivez l'Histoire.</span>
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
              Decouvrez des epoques fascinantes avec notre agence de voyage temporel de luxe.
              Des experiences sur mesure, une securite absolue, des souvenirs eternels.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="bg-copper px-8 text-lg font-semibold text-primary-foreground hover:bg-copper-light"
            >
              <Link href="/destinations">Voir les destinations</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-foreground/20 px-8 text-lg text-foreground hover:border-copper hover:text-copper bg-transparent"
            >
              <Link href="#chat">Parler a un agent IA</Link>
            </Button>
          </motion.div>
        </div>

        {/* Right: stats panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
          className="flex w-full flex-col gap-4 md:w-auto"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-4 border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-copper/10">
                <s.icon className="h-6 w-6 text-copper" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ArrowDown className="h-5 w-5 animate-bounce text-muted-foreground" />
      </motion.div>
    </section>
  )
}
