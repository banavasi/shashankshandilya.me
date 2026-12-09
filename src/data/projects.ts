export type CategoryId = "apps" | "ai" | "tools" | "platform" | "ui" | "edu";

export type IconKey =
  | "phone"
  | "music"
  | "globe"
  | "sparkle"
  | "clipboard"
  | "users"
  | "graph"
  | "chart"
  | "mic"
  | "terminal"
  | "plug"
  | "keyboard"
  | "bolt"
  | "download"
  | "shield"
  | "mail"
  | "layers"
  | "box"
  | "cap"
  | "route";

export interface Project {
  name: string;
  description: string;
  category: CategoryId;
  icon: IconKey;
  href?: string;
  linkLabel?: string;
  lang?: string;
  status?: string;
  featured?: boolean;
}

export const CATEGORIES: { id: CategoryId; title: string; blurb: string }[] = [
  { id: "apps", title: "Apps and sites", blurb: "Things people can open or install." },
  { id: "ai", title: "AI and agentic systems", blurb: "Multi-agent workflows, GraphRAG and AI products." },
  { id: "tools", title: "Developer tools", blurb: "Small tools I built for my own workflow, open source on GitHub." },
  { id: "platform", title: "Platform and backend", blurb: "Security, APIs and plumbing." },
  { id: "ui", title: "Design systems and UI libraries", blurb: "Component libraries I author and maintain." },
  { id: "edu", title: "Education platforms", blurb: "Web platforms I built for Arizona State University programs while at OneOrigin." },
];

// Excluded on purpose: forks, private repos (personal-vault, nishaya-matrimony, hub, Hermes-factory), and trivial repos (logo, flat-designs, banavasi).
export const PROJECTS: Project[] = [
  {
    name: "Intermission",
    description: "iPhone app to track movies and series, with a trailers feed, upcoming episodes, per-episode watch progress and watch-history import.",
    category: "apps",
    icon: "phone",
    lang: "SwiftUI",
    status: "In beta on TestFlight",
    featured: true,
    href: "/apps/intermission/",
  },
  {
    name: "Shruthi Box: Carnatic Studio",
    description: "Privacy policy and support site for the Shruthi Box: Carnatic Studio app.",
    category: "apps",
    icon: "music",
    lang: "HTML",
    href: "https://github.com/banavasi/shruthi-site",
    linkLabel: "Support site on GitHub",
  },
  {
    name: "shashankshandilya.me",
    description: "This website: Astro, static, served from Cloudflare Pages.",
    category: "apps",
    icon: "globe",
    lang: "Astro",
    href: "https://github.com/banavasi/shashankshandilya.me",
  },
  {
    name: "Sia (OneOrigin AI platform)",
    description: "OneOrigin's agentic AI engine for multi-agent workflows, GraphRAG knowledge extraction and document intelligence. I architected agentic solutions on top of it with LangChain/LangGraph, CrewAI and custom frameworks.",
    category: "ai",
    icon: "sparkle",
    featured: true,
    href: "https://www.oneorigin.us/",
  },
  {
    name: "AIRR (AI-Powered Rapid Recognition)",
    description: "Agentic co-pilot for transcript evaluation and credit-transfer automation, where specialised agents parse documents, match credits and validate transfers.",
    category: "ai",
    icon: "clipboard",
    featured: true,
  },
  {
    name: "HR Assist (GenAI recruitment platform)",
    description: "Agentic recruitment platform: agents screen candidates, schedule interviews, handle voice calls and transcripts, and score qualifications.",
    category: "ai",
    icon: "users",
  },
  {
    name: "GraphPulse",
    description: "GraphRAG database MVP with hybrid vector and graph search, built with FastAPI, PostgreSQL 16 and Apache AGE, with 49+ API endpoints, multi-user RBAC and cost tracking.",
    category: "ai",
    icon: "graph",
    lang: "Python",
  },
  {
    name: "Trading Copilot (repo: investor)",
    description: "Personal AI-powered trading command center on AWS: Terraform infrastructure, a FastAPI heartbeat engine, a React dashboard and Lambda trade executors.",
    category: "ai",
    icon: "chart",
    lang: "HCL",
    href: "https://github.com/banavasi/investor",
  },
  {
    name: "steno",
    description: "Live meeting transcription in your terminal: bot-free and local-first, with a rolling summary and an embedded Claude Code pane.",
    category: "tools",
    icon: "mic",
    lang: "Rust",
    featured: true,
    href: "https://github.com/banavasi/steno",
  },
  {
    name: "networkcop",
    description: "Terminal agent harness for front-end debugging that captures a Chrome DevTools session and answers questions strictly from it.",
    category: "tools",
    icon: "terminal",
    lang: "Rust",
    href: "https://github.com/banavasi/networkcop",
  },
  {
    name: "dev-harness",
    description: "Claude Code plugin for becoming a better developer: straight talk, diagrams, docs, a journal, explain-back, PR review, CI triage and exposure checks.",
    category: "tools",
    icon: "plug",
    lang: "Python",
    href: "https://github.com/banavasi/dev-harness",
  },
  {
    name: "keyflare",
    description: "Tiny floating keystroke HUD for Wayland (COSMIC and wlroots): a glassy bottom-right pill with a typing-heat speedometer and a password mode.",
    category: "tools",
    icon: "keyboard",
    lang: "C",
    href: "https://github.com/banavasi/keyflare",
  },
  {
    name: "process-kill",
    description: "Kill processes by port number.",
    category: "tools",
    icon: "bolt",
    lang: "Go",
    href: "https://github.com/banavasi/process-kill",
  },
  {
    name: "smart-downloader",
    description: "Chrome extension that detects and batch-downloads images and videos from any webpage.",
    category: "tools",
    icon: "download",
    lang: "JavaScript",
    href: "https://github.com/banavasi/smart-downloader",
  },
  {
    name: "GateKeeper",
    description: "Protect your API routes with 3 lines of code: audit trails, usage-based access rules and multi-tenant authentication, built with Bun, Hono, Next.js, PostgreSQL and Redis.",
    category: "platform",
    icon: "shield",
    lang: "TypeScript",
    featured: true,
    href: "https://github.com/banavasi/GateKeeper",
  },
  {
    name: "Email Tracking System",
    description: "Email tracking with open and click tracking, webhook events, unsubscribe handling and queue-based processing, built with Node.js, TypeScript, Express, Gmail API and MongoDB.",
    category: "platform",
    icon: "mail",
  },
  {
    name: "bootcn-vue",
    description: "Bootstrap 5 and Vue 3 component library with a CLI that copies components into your project, published to npm as @bootcn-vue packages.",
    category: "ui",
    icon: "layers",
    lang: "Vue",
    href: "https://www.npmjs.com/package/@bootcn-vue/cli",
    linkLabel: "On npm",
  },
  {
    name: "adms-ui-registry",
    description: "Vue 3 component registry implementing the ASU Rocket Design System, installed into projects through a CLI, with a shared ESLint config.",
    category: "ui",
    icon: "box",
    lang: "Vue",
    href: "https://github.com/banavasi/adms-ui-registry",
  },
  {
    name: "ASU Admissions Application UI",
    description: "Undergraduate admissions application front end built with Vue 3 and Bootstrap 5, with form validation, internationalization and analytics.",
    category: "edu",
    icon: "cap",
    href: "https://apply.apps.asu.edu",
  },
  {
    name: "ASU and Starbucks College Achievement Plan",
    description: "Web work for the ASU and Starbucks program that offers eligible Starbucks partners their first bachelor's degree online.",
    category: "edu",
    icon: "cap",
    href: "https://starbucks.asu.edu",
  },
  {
    name: "ASU and Uber Education Partnership",
    description: "Web work for the ASU and Uber program that offers eligible Uber drivers and their family members online degrees.",
    category: "edu",
    icon: "cap",
    href: "https://uber.asu.edu",
  },
  {
    name: "Student Management System (ASU internal)",
    description: "Full-stack internal ASU application connecting students with teaching and research assistants: applications, assignments and payroll.",
    category: "edu",
    icon: "route",
  },
];
