"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { accentStyles, projects } from "@/lib/portfolio-data"
import { theme } from "@/lib/theme"
import { AnimatedSection, SectionHeading } from "./animated-section"

export function ProjectsSection() {
  return (
    <AnimatedSection id="projects" className={`${theme.sectionPrimary} py-24 px-6`}>
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Portfolio"
          title="Key Projects"
          description="High-impact products across healthcare, fintech, and real-time platforms."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const styles = accentStyles[project.accent]
            const Icon = project.icon

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`group relative cursor-default overflow-hidden ${theme.card} p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${styles.border} ${styles.glow}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${styles.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-[0.06] dark:group-hover:opacity-[0.04]`} />

                <div className="relative">
                  <div className="mb-5 flex items-start justify-between">
                    <div className={`rounded-xl p-3 ${styles.icon}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles.badge}`}>
                      {project.role}
                    </span>
                  </div>

                  <p className={`mb-1 text-xs font-semibold uppercase tracking-wider ${theme.muted}`}>
                    {project.category}
                  </p>
                  <h3 className={`font-heading text-xl font-bold ${theme.heading}`}>{project.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${theme.muted}`}>{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className={theme.techChip}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute right-4 top-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <ArrowUpRight className={`h-4 w-4 ${theme.accent}`} />
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}
