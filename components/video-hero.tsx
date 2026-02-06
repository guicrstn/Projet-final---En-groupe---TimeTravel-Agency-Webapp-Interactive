"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"
import { motion } from "framer-motion"
import type { Destination } from "@/lib/destinations"

interface VideoHeroProps {
  destination: Destination
}

export function VideoHero({ destination }: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    // Check for reduced motion preference (accessibility + mobile perf)
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])

  const showVideo = !prefersReducedMotion && !videoFailed

  return (
    <section className="relative flex h-[70vh] min-h-[480px] items-end overflow-hidden">
      {/* Video or fallback image background */}
      {showVideo ? (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster={destination.poster}
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
          src={destination.video}
        />

      ) : (
        <div className="absolute inset-0">
          <Image
            src={destination.poster || destination.image || "/placeholder.svg"}
            alt={destination.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      )}

      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <Badge
            variant="outline"
            className="mb-4 bg-copper text-primary-foreground"
          >
            <MapPin className="mr-1 h-3 w-3" />
            {destination.era}
          </Badge>
          <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
            {destination.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground md:text-xl">
            {destination.tagline}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {destination.highlights.map((h) => (
              <Badge
                key={h}
                variant="secondary"
                className="rounded-full bg-secondary/80 text-sm text-secondary-foreground backdrop-blur-sm"
              >
                {h}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
