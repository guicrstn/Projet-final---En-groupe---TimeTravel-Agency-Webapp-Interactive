"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqItems } from "@/lib/faq"
import { FadeIn } from "@/components/motion"

export function FAQSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-12 md:flex-row">
          {/* Left: heading */}
          <FadeIn direction="left" className="md:w-2/5">
            <p className="text-sm font-semibold uppercase tracking-widest text-copper">FAQ</p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
              <span className="text-balance">Questions frequentes</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Tout ce que vous devez savoir avant de voyager dans le temps.
            </p>
          </FadeIn>

          {/* Right: accordion */}
          <div className="md:w-3/5">
            <Accordion type="single" collapsible>
              {faqItems.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="border-border"
                >
                  <AccordionTrigger className="py-5 text-left text-base font-medium text-foreground hover:text-copper hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
