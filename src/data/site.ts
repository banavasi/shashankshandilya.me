export const SITE_NAME = "Shashank Shandilya";
export const SITE_URL = "https://shashankshandilya.me";
export const TAGLINE = "Software engineer building full-stack products and agentic systems";
export const GITHUB_URL = "https://github.com/banavasi";
export const LINKEDIN_URL = "https://www.linkedin.com/in/shashank-shandilya-v/";
export const CONTACT_EMAIL = "contact@shashankshandilya.me";
// TODO: set when a current resume PDF exists (the old PDF on the previous site is outdated: it still says OneOrigin 2025-Present)
export const RESUME_PDF_URL = "";
export const LOCATION = "Phoenix area, Arizona, USA";

export const SITE_TITLE = "Shashank Shandilya \u00B7 Senior Platform Engineer & AI-native Full-Stack Engineer";
export const DEFAULT_DESCRIPTION = "Senior platform and AI-native full-stack engineer: CI/CD, Azure Bicep, release engineering, supply-chain security, MCP, agent orchestration and LLM evals.";
export const PERSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shashank Shandilya",
  jobTitle: "Senior Platform Engineer",
  url: "https://shashankshandilya.me",
  sameAs: ["https://github.com/banavasi"],
  knowsAbout: ["CI/CD", "Infrastructure as code - Azure Bicep", "Release engineering", "Supply-chain security", "React - TypeScript", "MCP", "Agent orchestration", "LLM evals", "RAG", "LLMOps"],
} as const;

export const NAV = [
  { label: "Projects", href: "/projects/" },
  { label: "Apps", href: "/apps/" },
  { label: "Resume", href: "/resume/" },
  { label: "About", href: "/about/" },
] as const;
