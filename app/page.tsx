import { HeroSection } from "@/components/home/hero-section"
import { AboutSection } from "@/components/home/about-section"
import { DestinationsPreview } from "@/components/home/destinations-preview"
import { ChatSection } from "@/components/home/chat-section"
import { FAQSection } from "@/components/home/faq-section"
import { BookingSection } from "@/components/home/booking-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <DestinationsPreview />
      <ChatSection />
      <BookingSection />
      <FAQSection />
    </>
  )
}
