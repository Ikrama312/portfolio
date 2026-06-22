"use client"

import { motion, useInView, useReducedMotion } from "framer-motion"
import { useRef, type ReactNode } from "react"
import { theme } from "@/lib/theme"

type AnimatedSectionProps = {
  children: ReactNode
  className?: string
  delay?: number
  id?: string
}

export function AnimatedSection({ children, className = "", delay = 0, id }: AnimatedSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : prefersReducedMotion ? {} : { opacity: 0, y: 32 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-14 text-center">
      {eyebrow && (
        <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.2em] ${theme.accent}`}>{eyebrow}</p>
      )}
      <h2 className={`font-heading text-4xl font-bold tracking-tight md:text-5xl ${theme.heading}`}>{title}</h2>
      {description && <p className={`mx-auto mt-4 max-w-2xl text-lg ${theme.muted}`}>{description}</p>}
    </div>
  )
}
