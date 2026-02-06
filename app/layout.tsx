import React from "react"
import type { Metadata, Viewport } from "next"
import { Outfit, Cormorant_Garamond } from "next/font/google"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ChatWidget } from "@/components/chat-widget"

import "./globals.css"

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" })
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-cormorant" })

export const metadata: Metadata = {
  title: "Chrono Voyages | Voyagez a travers le temps",
  description:
    "Agence de voyage temporel de luxe. Explorez Paris 1889, le Cretace, Florence 1504 et bien plus.",
}

export const viewport: Viewport = {
  themeColor: "#151a2b",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${outfit.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  )
}
