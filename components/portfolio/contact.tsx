"use client"

import type React from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Calendar, Github, GraduationCap, Languages, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { useState } from "react"
import { education, languages, profile } from "@/lib/portfolio-data"
import { theme } from "@/lib/theme"
import { AnimatedSection, SectionHeading } from "./animated-section"

export function ContactSection() {
  return (
    <AnimatedSection id="contact" className={`relative overflow-hidden py-24 px-6 ${theme.sectionPrimary}`}>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-transparent to-cyan-500/5" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Great"
          description="Open to lead engineering roles, consulting, and impactful full-stack projects."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <ContactLink href={`mailto:${profile.email}`} icon={<Mail className="h-5 w-5" />} label="Email" value={profile.email} />
            <ContactLink href={profile.phoneHref} icon={<Phone className="h-5 w-5" />} label="Phone" value={profile.phone} />
            <ContactLink href={profile.linkedin} icon={<Linkedin className="h-5 w-5" />} label="LinkedIn" value="linkedin.com/in/ikrama-ansari" external />
            <ContactLink href={profile.github} icon={<Github className="h-5 w-5" />} label="GitHub" value="github.com/Ikrama312" external />
            <div className={`flex items-center gap-4 p-4 ${theme.card}`}>
              <div className="rounded-lg bg-slate-100 p-2.5 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className={`text-xs ${theme.muted}`}>Location</p>
                <p className={`text-sm font-medium ${theme.subheading}`}>{profile.location}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <CalendarBooking />
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className={`p-6 ${theme.card}`}>
            <div className="mb-4 flex items-center gap-3">
              <GraduationCap className={`h-5 w-5 ${theme.accent}`} />
              <h3 className={`font-heading text-lg font-semibold ${theme.subheading}`}>Education</h3>
            </div>
            <p className={`font-medium ${theme.body}`}>{education.degree}</p>
            <p className={`mt-1 text-sm ${theme.accent}`}>{education.school}</p>
            <p className={`mt-2 text-sm ${theme.muted}`}>
              {education.location} · {education.period}
            </p>
          </div>

          <div className={`p-6 ${theme.card}`}>
            <div className="mb-4 flex items-center gap-3">
              <Languages className="h-5 w-5 text-cyan-700 dark:text-cyan-400" />
              <h3 className={`font-heading text-lg font-semibold ${theme.subheading}`}>Languages</h3>
            </div>
            <div className="space-y-3">
              {languages.map((lang) => (
                <div key={lang.name} className="flex items-center justify-between">
                  <span className={theme.body}>{lang.name}</span>
                  <span className={theme.badge}>{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

function ContactLink({
  href,
  icon,
  label,
  value,
  external,
}: {
  href: string
  icon: React.ReactNode
  label: string
  value: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`group flex cursor-pointer items-center gap-4 p-4 transition-all duration-200 hover:border-emerald-500/50 dark:hover:border-emerald-500/40 ${theme.card}`}
    >
      <div className="rounded-lg bg-slate-100 p-2.5 text-slate-600 transition-colors duration-200 group-hover:text-emerald-700 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:text-emerald-400">
        {icon}
      </div>
      <div>
        <p className={`text-xs ${theme.muted}`}>{label}</p>
        <p className={`text-sm font-medium transition-colors duration-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 ${theme.subheading}`}>
          {value}
        </p>
      </div>
    </a>
  )
}

function CalendarBooking() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [meetingTitle, setMeetingTitle] = useState("")
  const [meetingDescription, setMeetingDescription] = useState("")
  const [clientName, setClientName] = useState("")
  const [clientEmail, setClientEmail] = useState("")
  const prefersReducedMotion = useReducedMotion()

  const timeSlots = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"]

  const handleBookMeeting = () => {
    if (!selectedDate || !selectedTime || !meetingTitle || !clientName || !clientEmail) {
      alert("Please fill in all required fields")
      return
    }

    const startDateTime = new Date(`${selectedDate}T${selectedTime}:00`)
    const endDateTime = new Date(startDateTime.getTime() + 60 * 60 * 1000)
    const formatDateTime = (date: Date) => date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"

    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(meetingTitle)}&dates=${formatDateTime(startDateTime)}/${formatDateTime(endDateTime)}&details=${encodeURIComponent(`Meeting with ${clientName}\n\n${meetingDescription}\n\nClient Email: ${clientEmail}`)}&location=${encodeURIComponent("Video Call")}&add=${encodeURIComponent(profile.email)}`

    window.open(url, "_blank")
    setIsOpen(false)
    setSelectedDate("")
    setSelectedTime("")
    setMeetingTitle("")
    setMeetingDescription("")
    setClientName("")
    setClientEmail("")
  }

  return (
    <>
      <div className={`p-8 ${theme.card}`}>
        <h3 className={`font-heading text-xl font-bold ${theme.heading}`}>Schedule a Call</h3>
        <p className={`mt-2 text-sm ${theme.muted}`}>
          Book a 30-minute intro call to discuss your project, team, or role.
        </p>
        <button
          onClick={() => setIsOpen(true)}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
        >
          <Calendar className="h-4 w-4" />
          Book a Meeting
        </button>
      </div>

      {isOpen && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className={`my-8 w-full max-w-2xl p-8 shadow-2xl ${theme.card}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className={`font-heading text-2xl font-bold ${theme.heading}`}>Book a Meeting</h3>
              <button
                onClick={() => setIsOpen(false)}
                className={`cursor-pointer rounded-lg p-2 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 ${theme.muted}`}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                { label: "Your Name *", value: clientName, set: setClientName, type: "text", placeholder: "Enter your name" },
                { label: "Your Email *", value: clientEmail, set: setClientEmail, type: "email", placeholder: "Enter your email" },
                { label: "Meeting Title *", value: meetingTitle, set: setMeetingTitle, type: "text", placeholder: "Project Discussion", span: true },
              ].map((field) => (
                <div key={field.label} className={field.span ? "md:col-span-2" : ""}>
                  <label className={`mb-1.5 block text-sm font-medium ${theme.muted}`}>{field.label}</label>
                  <input
                    type={field.type}
                    value={field.value}
                    onChange={(e) => field.set(e.target.value)}
                    className={theme.input}
                    placeholder={field.placeholder}
                  />
                </div>
              ))}

              <div>
                <label className={`mb-1.5 block text-sm font-medium ${theme.muted}`}>Meeting Date *</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className={theme.input}
                />
              </div>

              <div>
                <label className={`mb-1.5 block text-sm font-medium ${theme.muted}`}>Meeting Time *</label>
                <select value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)} className={theme.input}>
                  <option value="">Select time</option>
                  {timeSlots.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className={`mb-1.5 block text-sm font-medium ${theme.muted}`}>Description</label>
                <textarea
                  value={meetingDescription}
                  onChange={(e) => setMeetingDescription(e.target.value)}
                  rows={3}
                  className={`${theme.input} resize-none`}
                  placeholder="What would you like to discuss?"
                />
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setIsOpen(false)}
                className={`flex-1 cursor-pointer rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800 ${theme.subheading}`}
              >
                Cancel
              </button>
              <button
                onClick={handleBookMeeting}
                className="flex-1 cursor-pointer rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                Book Meeting
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-6 py-8 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className={`text-sm ${theme.muted}`}>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js & TypeScript.
        </p>
        <div className="flex items-center gap-3">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className={`cursor-pointer rounded-lg p-2 transition-colors duration-200 hover:text-blue-600 dark:hover:text-blue-400 ${theme.muted}`}
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className={`cursor-pointer rounded-lg p-2 transition-colors duration-200 hover:text-slate-800 dark:hover:text-slate-300 ${theme.muted}`}
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
