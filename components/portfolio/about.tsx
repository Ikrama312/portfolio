"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { competencies, profile } from "@/lib/portfolio-data"
import { theme } from "@/lib/theme"
import { AnimatedSection, SectionHeading } from "./animated-section"

export function AboutSection() {
  const highlights = [
    "300%+ performance gains across production systems",
    "40% reduction in bugs via TypeScript migration",
    "Real-time healthcare & fintech at scale",
    "AI-augmented development with Claude Code & Cursor",
  ]

  return (
    <AnimatedSection id="about" className={`${theme.sectionPrimary} py-24 px-6`}>
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Leader Who Ships"
          description="Bridging technical excellence with business impact across healthcare, fintech, and enterprise platforms."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <div className={`${theme.cardMuted} p-8 backdrop-blur-sm`}>
            <p className={`text-lg leading-relaxed ${theme.body}`}>{profile.summary}</p>

            <ul className="mt-8 space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className={`flex items-start gap-3 ${theme.muted}`}
                >
                  <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${theme.accent}`} />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={`mb-4 font-heading text-xl font-semibold ${theme.subheading}`}>Core Competencies</h3>
            <div className="flex flex-wrap gap-2">
              {competencies.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03, duration: 0.3 }}
                  className={`cursor-default ${theme.techChip}`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
