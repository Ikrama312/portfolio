"use client"

import { AboutSection } from "@/components/portfolio/about"
import { ContactSection, Footer } from "@/components/portfolio/contact"
import { ExperienceSection } from "@/components/portfolio/experience"
import { HeroSection } from "@/components/portfolio/hero"
import { Navbar } from "@/components/portfolio/navbar"
import { ProjectsSection } from "@/components/portfolio/projects"
import { SkillsSection } from "@/components/portfolio/skills"
import { PortfolioThemeProvider } from "@/components/portfolio/theme-context"
import { theme } from "@/lib/theme"

export default function Portfolio() {
  return (
    <PortfolioThemeProvider>
      <div className={`overflow-x-hidden ${theme.page}`}>
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </PortfolioThemeProvider>
  )
}
