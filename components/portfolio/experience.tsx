"use client"

import { motion } from "framer-motion"
import { accentStyles, experiences } from "@/lib/portfolio-data"
import { theme } from "@/lib/theme"
import { AnimatedSection, SectionHeading } from "./animated-section"

export function ExperienceSection() {
  return (
    <AnimatedSection id="experience" className={`${theme.sectionSecondary} py-24 px-6`}>
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Career"
          title="Professional Experience"
          description="8+ years of building scalable products across healthcare, fintech, and enterprise."
        />

        <div className="relative space-y-8">
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-gradient-to-b from-emerald-500/60 via-cyan-500/40 to-violet-500/30" />

          {experiences.map((exp, index) => {
            const styles = accentStyles[exp.accent]

            return (
              <motion.div
                key={exp.company + exp.period}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-10"
              >
                <div className={`absolute left-0 top-6 h-3.5 w-3.5 rounded-full ring-4 ring-slate-100 dark:ring-slate-900 ${styles.dot}`} />

                <div className={`group cursor-default ${theme.card} p-6 transition-all duration-300 ${styles.border} hover:shadow-xl ${styles.glow}`}>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${styles.badge}`}>
                      {exp.period}
                    </span>
                    <span className={`text-xs ${theme.muted}`}>{exp.location}</span>
                  </div>
                  <h3 className={`font-heading text-xl font-bold ${theme.heading}`}>{exp.title}</h3>
                  <p className={`mb-4 text-sm font-semibold ${theme.accent}`}>{exp.company}</p>
                  <ul className="space-y-2">
                    {exp.highlights.map((h) => (
                      <li key={h.slice(0, 48)} className={`flex items-start gap-2 text-sm leading-relaxed ${theme.muted}`}>
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}
