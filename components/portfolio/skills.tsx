"use client"

import { motion } from "framer-motion"
import { accentStyles, skillCategories } from "@/lib/portfolio-data"
import { theme } from "@/lib/theme"
import { AnimatedSection, SectionHeading } from "./animated-section"

export function SkillsSection() {
  return (
    <AnimatedSection id="skills" className={`${theme.sectionSecondary} py-24 px-6`}>
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Expertise"
          title="Technical Skills"
          description="Full-stack capabilities from frontend architecture to cloud infrastructure and AI-augmented workflows."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const styles = accentStyles[category.accent]
            const Icon = category.icon

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={`group cursor-default ${theme.card} p-6 transition-all duration-300 ${styles.border}`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className={`rounded-lg p-2.5 ${styles.icon}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className={`font-heading text-base font-semibold ${theme.subheading}`}>{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className={theme.techChip}>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}
