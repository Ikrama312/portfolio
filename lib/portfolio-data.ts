import {
  Brain,
  Cloud,
  Code2,
  Database,
  Globe,
  HeartPulse,
  Layers,
  Rocket,
  Sparkles,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Muhammad Ikrama",
  title: "Lead Software Engineer",
  subtitle: "Full-Stack · AI-Augmented Development",
  email: "ikramaansari312@gmail.com",
  phone: "(+92) 333-3666-962",
  phoneHref: "tel:+923333666962",
  location: "Lahore, Pakistan",
  linkedin: "https://www.linkedin.com/in/ikrama-ansari",
  github: "https://github.com/Ikrama312",
  upwork: "https://www.upwork.com/freelancers/~01d8c4168d8ee750bc",
  photo: "/profile-photo.png",
  summary:
    "Lead Software Engineer with 8+ years building scalable web apps in React.js, Node.js, and TypeScript. Integrates AI dev tools (Claude Code, Cursor, @pdlc/forge) to ship faster and cleaner. Delivered 300%+ performance gains and 40% fewer bugs across healthcare and fintech. Leads teams, modernizes legacy systems, and drives engineering excellence.",
};

export const stats = [
  { value: "8+", label: "Years Experience" },
  { value: "300%+", label: "Performance Gains" },
  { value: "116K+", label: "Orders Processed" },
  { value: "40%", label: "Fewer Bugs" },
];

export const competencies = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "GraphQL",
  "REST APIs",
  "Redux",
  "AWS Serverless",
  "PostgreSQL",
  "Socket.io",
  "CI/CD",
  "Agile/Scrum",
  "Claude Code",
  "Cursor IDE",
  "@pdlc/forge",
  "System Architecture",
  "Team Leadership",
  "Performance Optimization",
];

export type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  accent: "emerald" | "cyan" | "amber" | "violet";
};

export const experiences: Experience[] = [
  {
    title: "Lead Software Engineer",
    company: "Innovatix Technology Partners",
    location: "Pakistan (Remote)",
    period: "2024 – Present",
    accent: "emerald",
    highlights: [
      "Architect enterprise applications with React.js, TypeScript & Node.js; leverage Claude Code, Cursor, and @pdlc/forge to accelerate sprint velocity by ~30%.",
      "Migrated legacy JS codebases to TypeScript, cutting production bugs by 35% and development cycles by 25%.",
      "Deliver real-time financial & healthcare solutions via WebSockets, GraphQL subscriptions, and CI/CD pipelines.",
    ],
  },
  {
    title: "Senior Frontend Developer",
    company: "Curenta",
    location: "LA, USA (Remote)",
    period: "2021 – 2024",
    accent: "cyan",
    highlights: [
      "Built a medication prescribing tool used by 1,200+ nurses, processing 116,000+ orders and reducing prescription errors by 30%.",
      "Implemented real-time tracking with Socket.io & Google Maps API; led TypeScript + GraphQL migration, cutting bug reports by 40%.",
      "Contributed to 300%+ revenue growth through high-performance UI; used Cursor AI to streamline refactoring and feature rollout.",
    ],
  },
  {
    title: "Senior Frontend Developer",
    company: "Netsol Technologies",
    location: "Lahore, Pakistan",
    period: "2020 – 2021",
    accent: "amber",
    highlights: [
      "Led developer team delivering healthcare platform with real-time chat (Socket.io), Twilio audio/video, and appointment booking.",
      "Appointment system reduced patient wait times by 40% and increased daily capacity by 25%.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Argon Tech Inc.",
    location: "Lahore, Pakistan",
    period: "2018 – 2020",
    accent: "violet",
    highlights: [
      "Built online learning platform (React.js + Node.js), improving uptime 50%, user engagement 40%, and retention 20%.",
    ],
  },
];

export type Project = {
  title: string;
  category: string;
  role: string;
  description: string;
  technologies: string[];
  icon: LucideIcon;
  accent: "emerald" | "cyan" | "amber" | "violet" | "rose";
  url?: string;
};

export const projects: Project[] = [
  {
    title: "Luminate",
    category: "Healthcare Platform",
    role: "Lead Frontend Dev",
    description:
      "Role-based access control, nurse & admin workflows, real-time video consultations, scheduling, and audit logging.",
    technologies: ["React", "TypeScript", "Socket.io", "Twilio", "RBAC"],
    icon: HeartPulse,
    accent: "emerald",
    url: "https://www.luminatemed.com/",
  },
  {
    title: "BaadMay",
    category: "BNPL Fintech",
    role: "Full-Stack Dev",
    description:
      "Shariah-compliant Buy Now Pay Later platform with Visa/Mastercard flow and 3-installment payments — 30% faster load times.",
    technologies: ["React", "TypeScript", "Node.js", "Payment APIs"],
    icon: Wallet,
    accent: "cyan",
    url: "https://baadmay.com/index.html",
  },
  {
    title: "Wander App",
    category: "Location Rewards",
    role: "Full-Stack Dev",
    description:
      "Google Maps radius-based gift card drops + crypto quiz rewards on React, Node.js & AWS — 45% engagement lift.",
    technologies: ["React", "Node.js", "AWS", "Google Maps", "Web3"],
    icon: Globe,
    accent: "amber",
  },
  {
    title: "Lottery Platform",
    category: "Gaming & Admin",
    role: "Full-Stack Dev",
    description: "Scratch cards, draws, schedulers — 35% less admin workload.",
    technologies: ["React", "TypeScript", "AWS Serverless"],
    icon: Sparkles,
    accent: "violet",
  },
  {
    title: "Curenta Prescribing",
    category: "Healthcare",
    role: "Senior Frontend Dev",
    description:
      "Medication prescribing tool serving 1,200+ nurses with 116,000+ orders — 30% reduction in prescription errors.",
    technologies: ["React", "TypeScript", "GraphQL", "Socket.io"],
    icon: Users,
    accent: "rose",
    url: "https://curenta.com/",
  },
];

export type SkillCategory = {
  title: string;
  icon: LucideIcon;
  skills: string[];
  accent: "emerald" | "cyan" | "amber" | "violet";
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages & Frontend",
    icon: Code2,
    accent: "emerald",
    skills: [
      "JavaScript (ES2023+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Backend & APIs",
    icon: Database,
    accent: "cyan",
    skills: [
      "Node.js",
      "GraphQL",
      "REST APIs",
      "Web3",
      "Express.js",
      "Socket.io",
      "WebSockets",
    ],
  },
  {
    title: "AI Dev Tools",
    icon: Brain,
    accent: "violet",
    skills: ["Claude Code", "Cursor IDE", "@pdlc/forge"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    accent: "amber",
    skills: [
      "AWS Serverless",
      "S3",
      "API Gateway",
      "CloudWatch",
      "CI/CD",
      "Git",
      "GitHub Actions",
    ],
  },
  {
    title: "Database & Real-Time",
    icon: Layers,
    accent: "emerald",
    skills: ["PostgreSQL", "Firebase", "Twilio API", "Google Maps API"],
  },
  {
    title: "Leadership & Process",
    icon: Rocket,
    accent: "cyan",
    skills: [
      "Technical Leadership",
      "Agile/Scrum",
      "Code Review",
      "Developer Mentoring",
      "System Architecture",
    ],
  },
];

export const education = {
  degree: "BS, Computer Science",
  school: "Comsats University of Information Technology",
  location: "Islamabad, Pakistan",
  period: "2014 – 2018",
};

export const languages = [
  { name: "Urdu", level: "Native" },
  { name: "English", level: "Fluent" },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const accentStyles = {
  emerald: {
    dot: "bg-emerald-600 dark:bg-emerald-400",
    badge:
      "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/30",
    gradient: "from-emerald-500 to-teal-500",
    icon: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
    border: "hover:border-emerald-500/50 dark:hover:border-emerald-500/40",
    glow: "group-hover:shadow-emerald-500/15 dark:group-hover:shadow-emerald-500/10",
  },
  cyan: {
    dot: "bg-cyan-600 dark:bg-cyan-400",
    badge:
      "bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-400 dark:border-cyan-500/30",
    gradient: "from-cyan-500 to-blue-500",
    icon: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-400",
    border: "hover:border-cyan-500/50 dark:hover:border-cyan-500/40",
    glow: "group-hover:shadow-cyan-500/15 dark:group-hover:shadow-cyan-500/10",
  },
  amber: {
    dot: "bg-amber-600 dark:bg-amber-400",
    badge:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-400 dark:border-amber-500/30",
    gradient: "from-amber-500 to-orange-500",
    icon: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
    border: "hover:border-amber-500/50 dark:hover:border-amber-500/40",
    glow: "group-hover:shadow-amber-500/15 dark:group-hover:shadow-amber-500/10",
  },
  violet: {
    dot: "bg-violet-600 dark:bg-violet-400",
    badge:
      "bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-500/15 dark:text-violet-400 dark:border-violet-500/30",
    gradient: "from-violet-500 to-purple-500",
    icon: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400",
    border: "hover:border-violet-500/50 dark:hover:border-violet-500/40",
    glow: "group-hover:shadow-violet-500/15 dark:group-hover:shadow-violet-500/10",
  },
  rose: {
    dot: "bg-rose-600 dark:bg-rose-400",
    badge:
      "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-400 dark:border-rose-500/30",
    gradient: "from-rose-500 to-pink-500",
    icon: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400",
    border: "hover:border-rose-500/50 dark:hover:border-rose-500/40",
    glow: "group-hover:shadow-rose-500/15 dark:group-hover:shadow-rose-500/10",
  },
} as const;
