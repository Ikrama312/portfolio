"use client"

import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowDown,
  Briefcase,
  Calendar,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react"
import Image from "next/image"
import { profile, stats } from "@/lib/portfolio-data"
import { theme } from "@/lib/theme"
import { AnimatedBackground, ScrollIndicator } from "./background"

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.12 },
    },
  }

  const item = {
    hidden: prefersReducedMotion ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section className={`relative flex min-h-screen items-center overflow-hidden pt-24 ${theme.sectionPrimary}`}>
      <AnimatedBackground />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16">
        <motion.div variants={container} initial="hidden" animate="show" className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.div
              variants={item}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-4 py-1.5 dark:border-emerald-500/30 dark:bg-emerald-500/10"
            >
              <Sparkles className={`h-3.5 w-3.5 ${theme.accent}`} />
              <span className={`text-sm font-medium ${theme.accent}`}>Available for Lead & Senior Roles</span>
            </motion.div>

            <motion.p variants={item} className={`mb-3 text-sm font-semibold uppercase tracking-[0.25em] ${theme.muted}`}>
              {profile.subtitle}
            </motion.p>

            <motion.h1 variants={item} className={`font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl ${theme.heading}`}>
              {profile.name.split(" ")[0]}
              <br />
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400">
                {profile.name.split(" ").slice(1).join(" ")}
              </span>
            </motion.h1>

            <motion.p variants={item} className={`mt-4 text-2xl font-semibold sm:text-3xl ${theme.subheading}`}>
              {profile.title}
            </motion.p>

            <motion.p variants={item} className={`mt-6 max-w-xl text-lg leading-relaxed ${theme.muted}`}>
              {profile.summary.split(".")[0]}.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}?subject=Let's%20Collaborate`}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                <Mail className="h-4 w-4" />
                Let&apos;s Connect
              </a>
              <a
                href="#contact"
                className={`inline-flex cursor-pointer items-center gap-2 px-6 py-3 text-sm font-semibold ${theme.iconButton} hover:text-emerald-700 dark:hover:text-emerald-400`}
              >
                <Calendar className="h-4 w-4" />
                Book a Meeting
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className={`${theme.iconButton} hover:border-blue-400 hover:text-blue-600 dark:hover:border-blue-500/40 dark:hover:text-blue-400`}
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className={`${theme.iconButton} hover:text-slate-900 dark:hover:text-slate-100`}
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.upwork}
                target="_blank"
                rel="noreferrer"
                className={`${theme.iconButton} hover:text-emerald-700 dark:hover:text-emerald-400`}
                aria-label="Upwork"
              >
                <Briefcase className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className={theme.statCard}>
                  <p className={`font-heading text-2xl font-bold ${theme.accentStrong}`}>{stat.value}</p>
                  <p className={`mt-1 text-xs ${theme.muted}`}>{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={item} className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative mx-auto aspect-square max-w-[380px]">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-emerald-500/20 via-transparent to-cyan-500/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-emerald-500/10 dark:border-slate-700/60 dark:bg-slate-900">
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  width={480}
                  height={480}
                  className="aspect-square w-full object-cover"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent p-6">
                  <p className="font-heading text-lg font-bold text-white">{profile.name}</p>
                  <p className="text-sm text-emerald-300">{profile.title}</p>
                </div>
              </div>

              <motion.div
                animate={prefersReducedMotion ? {} : { y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-2 top-8 rounded-xl border border-emerald-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-sm dark:border-emerald-500/30 dark:bg-slate-900/90"
              >
                <p className={`text-xs ${theme.muted}`}>AI-Augmented</p>
                <p className={`text-sm font-semibold ${theme.accent}`}>30% Faster Sprints</p>
              </motion.div>

              <motion.div
                animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -left-2 bottom-24 rounded-xl border border-cyan-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-sm dark:border-cyan-500/30 dark:bg-slate-900/90"
              >
                <p className={`text-xs ${theme.muted}`}>Healthcare & Fintech</p>
                <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">8+ Years</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className={`mt-12 inline-flex cursor-pointer items-center gap-2 text-sm transition-colors hover:text-emerald-700 dark:hover:text-emerald-400 ${theme.muted}`}
        >
          Explore my work
          <ArrowDown className="h-4 w-4" />
        </motion.a>
      </div>

      <ScrollIndicator />
    </section>
  )
}
