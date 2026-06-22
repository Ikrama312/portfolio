"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Menu, Moon, Sun, X } from "lucide-react"
import { useEffect, useState } from "react"
import { navLinks, profile } from "@/lib/portfolio-data"
import { theme } from "@/lib/theme"
import { usePortfolioTheme } from "./theme-context"

export function Navbar() {
  const { isDark, toggleTheme } = usePortfolioTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-5 py-3 transition-all duration-300 ${
          scrolled
            ? "border-slate-200 bg-white/90 shadow-lg shadow-slate-200/50 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/80 dark:shadow-black/20"
            : "border-transparent bg-transparent"
        }`}
      >
        <a
          href="#"
          className={`font-heading text-lg font-bold tracking-tight transition-colors hover:text-emerald-700 dark:hover:text-emerald-400 ${theme.heading}`}
        >
          {profile.name.split(" ")[1]}
          <span className={theme.accent}>.</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={`cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${theme.navLink}`}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className={`cursor-pointer p-2.5 transition-colors duration-200 hover:text-emerald-700 dark:hover:border-emerald-500/40 dark:hover:text-emerald-400 ${theme.iconButton}`}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="hidden cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 sm:inline-flex"
          >
            Hire Me
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`cursor-pointer p-2.5 md:hidden ${theme.iconButton}`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-200 bg-white/95 p-4 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/95 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block cursor-pointer rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-slate-100 hover:text-emerald-700 dark:hover:bg-slate-800 dark:hover:text-emerald-400 ${theme.subheading}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 block cursor-pointer rounded-xl bg-emerald-600 px-4 py-2.5 text-center text-sm font-semibold text-white dark:bg-emerald-500 dark:text-slate-950"
          >
            Hire Me
          </a>
        </motion.div>
      )}
    </header>
  )
}
