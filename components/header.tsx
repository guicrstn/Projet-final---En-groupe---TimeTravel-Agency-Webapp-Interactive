"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Hourglass } from "lucide-react"
import { Button } from "@/components/ui/button"

const leftLinks = [
  { href: "/", label: "Accueil" },
  { href: "/destinations", label: "Destinations" },
]

const rightLinks = [
  { href: "/#chat", label: "Assistant" },
  { href: "/#booking", label: "Reserver" },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/90 shadow-sm backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 md:justify-center">
        {/* Desktop: left nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigation gauche">
          {leftLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-copper"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Center logo */}
        <Link href="/" className="flex items-center gap-2 md:mx-12" aria-label="Chrono Voyages Accueil">
          <Hourglass className="h-5 w-5 text-copper" />
          <span className="font-serif text-lg font-bold tracking-tight text-foreground">
            Chrono Voyages
          </span>
        </Link>

        {/* Desktop: right nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigation droite">
          {rightLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-copper"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild size="sm" className="bg-copper text-primary-foreground hover:bg-copper-light">
            <Link href="/#booking">Planifier</Link>
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="text-foreground md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          className="border-t border-border bg-card px-6 pb-6 md:hidden"
          aria-label="Navigation mobile"
        >
          <div className="flex flex-col gap-4 pt-4">
            {[...leftLinks, ...rightLinks].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base font-medium text-muted-foreground transition-colors hover:text-copper"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button
              asChild
              className="mt-2 w-full bg-copper text-primary-foreground hover:bg-copper-light"
            >
              <Link href="/#booking" onClick={() => setMobileOpen(false)}>
                Planifier un voyage
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}
