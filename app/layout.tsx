import type React from "react"
import type { Metadata } from "next"
import { Figtree, Noto_Sans } from "next/font/google"
import "./globals.css"

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Muhammad Ikrama — Lead Software Engineer | Full-Stack",
  description:
    "Lead Software Engineer with 8+ years in React.js, Node.js, and TypeScript. AI-augmented development across healthcare and fintech. 300%+ performance gains, 40% fewer bugs.",
  keywords: [
    "Muhammad Ikrama",
    "Lead Software Engineer",
    "Full-Stack Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "AI-Augmented Development",
    "Healthcare",
    "Fintech",
  ],
  authors: [{ name: "Muhammad Ikrama" }],
  openGraph: {
    title: "Muhammad Ikrama — Lead Software Engineer",
    description:
      "8+ years building scalable web apps. AI-augmented development with Claude Code, Cursor & @pdlc/forge.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${figtree.variable} ${notoSans.variable} font-body antialiased`}>{children}</body>
    </html>
  )
}
