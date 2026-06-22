"use client"

import { motion, useReducedMotion } from "framer-motion"
import { useMemo } from "react"

export function AnimatedBackground() {
  const prefersReducedMotion = useReducedMotion()

  const particles = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 7) % 100}%`,
        top: `${(i * 23 + 11) % 100}%`,
        delay: `${(i % 10) * 0.4}s`,
        size: i % 3 === 0 ? 2 : 1,
      })),
    [],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute -right-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-cyan-500/8 blur-[100px]" />
      <div className="absolute left-1/2 top-1/3 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-violet-500/5 blur-[80px]" />

      {!prefersReducedMotion &&
        particles.map((p) => (
          <span
            key={p.id}
            className="particle absolute rounded-full bg-emerald-400/40"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
            }}
          />
        ))}

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(248,250,252,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(248,250,252,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  )
}

export function ScrollIndicator() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
      transition={{ duration: 2, repeat: prefersReducedMotion ? 0 : Infinity, ease: "easeInOut" }}
      className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
    >
      <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-emerald-600/50 p-1.5 dark:border-emerald-500/50">
        <div className="h-2 w-1 rounded-full bg-emerald-600 dark:bg-emerald-400" />
      </div>
    </motion.div>
  )
}
