import rawProjects from "./projects.json";
import type { IconKey } from "./icons";

export type { IconKey };

export type CategoryId = "apps" | "ai" | "tools" | "platform" | "ui" | "edu";

export interface Category {
  id: CategoryId;
  title: string;
  blurb: string;
}

export interface ProjectTimeframe {
  first: string | null;
  last: string | null;
}

export interface ProjectLinks {
  repo?: string;
  live?: string;
  appStore?: string;
  npm?: string;
  repoLabel?: string;
}

export interface ProjectImage {
  src: string;
  kind: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectDiagram {
  name: string;
  title: string;
  caption: string;
  illustrative: boolean;
  light: string;
  dark: string;
  width: number;
  height: number;
}

export interface ProjectSketch {
  name: string;
  title: string;
  caption: string;
  light: string;
  dark: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  name: string;
  category: CategoryId;
  featured: boolean;
  oneLiner: string;
  org: string | null;
  role: string | null;
  roleNote: string | null;
  roleUnconfirmed: boolean;
  timeframe: ProjectTimeframe;
  year: string | null;
  status: string | null;
  stack: string[];
  features: string[];
  links: ProjectLinks;
  companyWork: boolean;
  publicRepo: boolean;
  problem: string | null;
  built: string[];
  how: string[];
  outcome: string | null;
  images: ProjectImage[];
  diagrams: ProjectDiagram[];
  sketches: ProjectSketch[];
}

export const CATEGORIES: Category[] = [
  { id: "apps", title: "Apps and sites", blurb: "Things people can open or install." },
  { id: "ai", title: "AI and agentic systems", blurb: "Multi-agent workflows, GraphRAG and AI products." },
  { id: "tools", title: "Developer tools", blurb: "Small tools I built for my own workflow, open source on GitHub." },
  { id: "platform", title: "Platform and backend", blurb: "Security, APIs and plumbing." },
  { id: "ui", title: "Design systems and UI libraries", blurb: "Component libraries I author and maintain." },
  { id: "edu", title: "Education platforms", blurb: "Web platforms I built for Arizona State University programs." },
];

const CATEGORY_ORDER: Record<CategoryId, number> = {
  apps: 0,
  ai: 1,
  tools: 2,
  platform: 3,
  ui: 4,
  edu: 5,
};

const RAW = rawProjects as unknown as Project[];

// JSON order is display order within each category; a stable sort by
// category order only groups them, it does not reorder inside a group.
export const PROJECTS: Project[] = [...RAW].sort(
  (a, b) => CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category],
);

export function projectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

const LEDGER_NO = new Map<string, string>();
{
  let next = 0;
  for (const category of CATEGORIES) {
    for (const project of PROJECTS.filter((entry) => entry.category === category.id)) {
      next += 1;
      LEDGER_NO.set(project.slug, String(next).padStart(2, "0"));
    }
  }
}

export function ledgerNo(slug: string): string | undefined {
  return LEDGER_NO.get(slug);
}

export function projectsByCategory(): { category: Category; projects: Project[] }[] {
  return CATEGORIES.map((category) => ({
    category,
    projects: PROJECTS.filter((project) => project.category === category.id),
  }));
}

export function neighbours(slug: string): { previous: Project; next: Project } | undefined {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index < 0) return undefined;
  const count = PROJECTS.length;
  return {
    previous: PROJECTS[(index - 1 + count) % count],
    next: PROJECTS[(index + 1) % count],
  };
}

export const SELECTED: string[] = [
  "intermission",
  "agentic-ai-platform",
  "airr",
  "steno",
  "gatekeeper",
];

const NO_STAMP_STATUSES = new Set([
  "Company product",
  "Internal",
  "Paused",
  "Phase 1 prototype",
  "MVP, not updated since Dec 2025",
]);

export function showStamp(p: Project): boolean {
  if (p.companyWork) return false;
  const status = (p.status ?? "").trim();
  if (!status || NO_STAMP_STATUSES.has(status)) return false;
  return /active|beta|live|open source|published|shipped|testflight/i.test(status) || p.publicRepo;
}

export function typeLabel(p: Project): string {
  if (p.companyWork) return p.org ? `Company work \u00B7 ${p.org}` : "Company work";
  if (p.publicRepo) return "Open source";
  return "Personal";
}

export function stackShort(p: Project): string {
  return p.stack.slice(0, 2).join(" \u00B7 ");
}

const ICON_BY_SLUG: Record<string, IconKey> = {
  "software-factory": "loop",
  intermission: "phone",
  "shruthi-box": "music",
  "shashankshandilya-me": "globe",
  "agentic-ai-platform": "sparkle",
  airr: "clipboard",
  "hr-assist": "users",
  graphpulse: "graph",
  "trading-copilot": "chart",
  steno: "mic",
  networkcop: "terminal",
  "dev-harness": "plug",
  keyflare: "keyboard",
  "process-kill": "bolt",
  "smart-downloader": "download",
  gatekeeper: "shield",
  "email-tracking": "mail",
  "adms-ui-registry": "box",
  "bootcn-vue": "layers",
  "asu-admissions": "cap",
  "asu-starbucks": "cap",
  "asu-uber": "cap",
  "asu-sms": "route",
};

const ICON_BY_CATEGORY: Record<CategoryId, IconKey> = {
  apps: "globe",
  ai: "sparkle",
  tools: "terminal",
  platform: "shield",
  ui: "layers",
  edu: "cap",
};

export function iconFor(p: Project): IconKey {
  return ICON_BY_SLUG[p.slug] ?? ICON_BY_CATEGORY[p.category];
}
