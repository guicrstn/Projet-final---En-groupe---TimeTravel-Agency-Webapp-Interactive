"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

/* ------------------------------------------------------------------ */
/*  Mock response engine — easily replaceable with a real API later   */
/* ------------------------------------------------------------------ */
interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

const quickQuestions = [
  "Quels sont vos tarifs ?",
  "Quelle destination me recommandez-vous ?",
  "Le voyage temporel est-il sur ?",
  "Comment annuler une reservation ?",
  "Quels equipements fournissez-vous ?",
]

function generateMockResponse(message: string): string {
  const lower = message.toLowerCase()

  // Price-related
  if (lower.includes("prix") || lower.includes("tarif") || lower.includes("cout") || lower.includes("combien")) {
    return "Nos tarifs varient selon la destination : Paris 1889 a partir de 4 900 EUR/pers. (3 jours), le Cretace a partir de 6 500 EUR/pers. (4 jours), et Florence 1504 a partir de 5 800 EUR/pers. (3 jours). Tous les tarifs incluent le transport temporel, l'hebergement premium et les guides experts. Souhaitez-vous des details sur une destination en particulier ?"
  }

  // Destination recommendation
  if (lower.includes("recommand") || lower.includes("quelle destination") || lower.includes("conseil")) {
    return "Cela depend de vos preferences ! Si vous aimez l'art et la culture, je vous recommande Florence 1504 pour vivre la Renaissance. Pour une aventure unique, le Cretace -65M vous plongera dans un monde prehistorique. Et si vous revez d'elegance et de festivites, Paris 1889 est ideal. Qu'est-ce qui vous attire le plus : l'art, l'aventure ou la fete ?"
  }

  // Safety
  if (lower.includes("sur") || lower.includes("securite") || lower.includes("danger") || lower.includes("risque")) {
    return "La securite est notre priorite absolue. Chaque voyageur est equipe d'un bouclier temporel personnel et accompagne par un guide certifie. Notre technologie est testee et validee par le Consortium International du Voyage Temporel, avec un taux de satisfaction de 99,97%. Vous etes entre de bonnes mains !"
  }

  // Cancellation
  if (lower.includes("annul") || lower.includes("rembours") || lower.includes("cancel")) {
    return "Notre politique d'annulation est flexible : gratuite jusqu'a 30 jours avant le depart, 50% retenus entre 30 et 15 jours, et montant total du en dessous de 15 jours. Nous proposons egalement une assurance annulation optionnelle qui couvre les cas de force majeure."
  }

  // Equipment
  if (lower.includes("equipement") || lower.includes("apporter") || lower.includes("vetement")) {
    return "Nous fournissons tout le necessaire : tenues d'epoque sur mesure, equipement de protection temporelle, kits de communication et materiel specifique a chaque destination. Vous n'avez rien a apporter de special, juste vos medicaments personnels si necessaire."
  }

  // Paris
  if (lower.includes("paris") || lower.includes("1889") || lower.includes("eiffel")) {
    return "Paris 1889, c'est la Belle Epoque dans toute sa splendeur ! Assistez a l'inauguration de la Tour Eiffel, explorez l'Exposition Universelle et profitez des bals parisiens. 3 jours d'immersion totale a partir de 4 900 EUR/pers. Un voyage inoubliable pour les amateurs d'art et d'histoire."
  }

  // Cretaceous
  if (lower.includes("dinosaure") || lower.includes("cretace") || lower.includes("prehistoire")) {
    return "Le Cretace -65M est notre destination la plus aventureuse ! Observez les derniers dinosaures depuis des plateformes securisees, explorez des sentiers fossiles et dormez dans un camp de luxe en pleine nature prehistorique. 4 jours d'expedition a partir de 6 500 EUR/pers."
  }

  // Florence
  if (lower.includes("florence") || lower.includes("renaissance") || lower.includes("michel-ange")) {
    return "Florence 1504, c'est l'art a son apogee ! Visitez l'atelier de Michel-Ange, decouvrez l'architecture de Brunelleschi et dinez avec les Medicis. 3 jours de pur genie artistique a partir de 5 800 EUR/pers. Parfait pour les passionnes d'art et de culture."
  }

  // Default
    return "Merci pour votre question ! Je suis le conseiller virtuel de Chrono Voyages, specialise dans les voyages temporels de luxe. Je peux vous renseigner sur nos 3 destinations (Paris 1889, Cretace -65M, Florence 1504), les tarifs, la securite et les conditions de reservation. Comment puis-je vous aider ?"
}

/* ------------------------------------------------------------------ */
/*  Chat Widget Component                                             */
/* ------------------------------------------------------------------ */
export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Bienvenue chez Chrono Voyages ! Je suis votre conseiller temporel virtuel. Posez-moi vos questions sur nos destinations, tarifs ou conditions de voyage. Comment puis-je vous aider ?",
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  async function handleSend(text?: string) {
    const msg = text || input.trim()
    if (!msg) return

    setMessages((prev) => [...prev, { role: "user", content: msg }])
    setInput("")
    setIsTyping(true)

    // Simulate a delay for realism
    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 600))

    const response = generateMockResponse(msg)
    setMessages((prev) => [...prev, { role: "assistant", content: response }])
    setIsTyping(false)
  }

  return (
    <>
      {/* Floating bubble button */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-copper text-primary-foreground shadow-lg shadow-copper/20 transition-transform hover:scale-105"
          aria-label="Ouvrir le chat"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[500px] w-[380px] max-w-[calc(100vw-3rem)] flex-col border border-border bg-card shadow-2xl shadow-black/10">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/50 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-copper/10">
                <Bot className="h-5 w-5 text-copper" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Conseiller Temporel</p>
                <p className="text-xs text-muted-foreground">En ligne</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Fermer le chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 px-4 py-3" ref={scrollRef}>
            <div className="flex flex-col gap-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      msg.role === "assistant" ? "bg-copper/10" : "bg-secondary"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <Bot className="h-4 w-4 text-copper" />
                    ) : (
                      <User className="h-4 w-4 text-secondary-foreground" />
                    )}
                  </div>
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === "assistant"
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-copper text-primary-foreground"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-copper/10">
                    <Bot className="h-4 w-4 text-copper" />
                  </div>
                  <div className="rounded-2xl bg-secondary px-4 py-2.5 text-sm text-muted-foreground">
                    <span className="inline-flex gap-1">
                      <span className="animate-bounce">.</span>
                      <span className="animate-bounce" style={{ animationDelay: "0.1s" }}>.</span>
                      <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>.</span>
                    </span>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Quick questions */}
          {messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-border/50 px-4 py-3">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="rounded-full border border-border/50 bg-secondary/50 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-copper/50 hover:text-foreground"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
            className="flex items-center gap-2 border-t border-border/50 px-4 py-3"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Posez-moi vos questions..."
              className="flex-1 rounded-xl border-border/50 bg-secondary/50 text-foreground placeholder:text-muted-foreground"
              aria-label="Message au chatbot"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isTyping}
              className="h-9 w-9 rounded-xl bg-copper text-primary-foreground hover:bg-copper-light disabled:opacity-50"
              aria-label="Envoyer le message"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      )}
    </>
  )
}
