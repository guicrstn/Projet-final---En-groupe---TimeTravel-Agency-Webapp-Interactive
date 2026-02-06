import Link from "next/link"
import { Hourglass } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-6 py-16">
        {/* Top: centered brand */}
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2">
            <Hourglass className="h-5 w-5 text-copper-light" />
            <span className="font-serif text-xl font-bold">Chrono Voyages</span>
          </div>
          <p className="max-w-md text-sm text-background/60">
            Agence de voyage temporel de luxe. Des experiences uniques a travers les epoques les plus fascinantes de l'Histoire.
          </p>
        </div>

        {/* Middle: horizontal nav */}
        <nav className="mt-10 flex flex-wrap items-center justify-center gap-8" aria-label="Footer navigation">
          <Link href="/" className="text-sm text-background/60 transition-colors hover:text-copper-light">
            Accueil
          </Link>
          <Link href="/destinations" className="text-sm text-background/60 transition-colors hover:text-copper-light">
            Destinations
          </Link>
          <Link href="/#chat" className="text-sm text-background/60 transition-colors hover:text-copper-light">
            Assistant IA
          </Link>
          <Link href="/#booking" className="text-sm text-background/60 transition-colors hover:text-copper-light">
            Reserver
          </Link>
        </nav>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-xs text-background/40">
          Projet fictif a vocation educative. Aucun voyage temporel reel n'est propose.
        </p>

        <div className="mt-8 border-t border-background/10 pt-6 text-center text-xs text-background/40">
          {new Date().getFullYear()} Chrono Voyages. Tous droits reserves.
        </div>
      </div>
    </footer>
  )
}
