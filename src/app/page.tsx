import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { CollectionsSection } from '@/components/sections/CollectionsSection'
import { PricingSection } from '@/components/sections/PricingSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { PartnersSection } from '@/components/sections/PartnersSection'
import { EventsSection } from '@/components/sections/EventsSection'
import { FaqSection } from '@/components/sections/FaqSection'
import { CareersSection } from '@/components/sections/CareersSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { Separator } from '@/components/ui/separator'

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <main>
        <AboutSection />
        <Separator className="my-12" />
        <ServicesSection />
        <Separator className="my-12" />
        <CollectionsSection />
        <Separator className="my-12" />
        <PricingSection />
        <Separator className="my-12" />
        <TestimonialsSection />
        <Separator className="my-12" />
        <PartnersSection />
        <Separator className="my-12" />
        <EventsSection />
        <Separator className="my-12" />
        <FaqSection />
        <Separator className="my-12" />
        <CareersSection />
        <Separator className="my-12" />
        <ContactSection />
      </main>
    </div>
  )
}
