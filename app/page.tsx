"use client"

import { SpaceBackground } from "@/components/portfolio/space-background"
import { Navigation } from "@/components/portfolio/navigation"
import { HeroSection } from "@/components/portfolio/hero-section"
import { ArchitecturedEcosystems } from "@/components/portfolio/architected-ecosystems"
import { CapabilitiesSection } from "@/components/portfolio/capabilities-section"
import { JourneySection } from "@/components/portfolio/journey-section"
import { ContactSection } from "@/components/portfolio/contact-section"
import { Footer } from "@/components/portfolio/footer"

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Animated Space Background */}
      <SpaceBackground />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <HeroSection />
        
        {/* Architected Ecosystems - Code2Lead, SiSyria, Ben Edeek */}
        <ArchitecturedEcosystems />
        
        {/* Capabilities & Skills */}
        <CapabilitiesSection />
        
        {/* The Journey / About */}
        <JourneySection />
        
        {/* Contact / CTA */}
        <ContactSection />
        
        {/* Footer */}
        <Footer />
      </div>
    </main>
  )
}
