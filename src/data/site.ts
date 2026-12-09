export const SITE_NAME = "Shashank Shandilya";
export const SITE_URL = "https://shashankshandilya.me";
export const TAGLINE = "Software engineer building full-stack products and agentic systems";
export const GITHUB_URL = "https://github.com/banavasi";
export const LINKEDIN_URL = "https://www.linkedin.com/in/shashank-shandilya-v/";
export const CONTACT_EMAIL = "contact@shashankshandilya.me";
// TODO: set when a current resume PDF exists (the old PDF on the previous site is outdated: it still says OneOrigin 2025-Present)
export const RESUME_PDF_URL = "";
export const LOCATION = "Phoenix area, Arizona, USA";

/** Repo URLs approved for public linking. Private repositories are never linked. */
const PUBLIC_REPO_URLS: ReadonlySet<string> = new Set([
  "https://github.com/banavasi/dev-harness",
]);

export function isPublicRepoUrl(url: string | undefined): url is string {
  return url !== undefined && PUBLIC_REPO_URLS.has(url);
}

export const NAV = [
  { label: "Projects", href: "/projects/" },
  { label: "About", href: "/about/" },
  { label: "Resume", href: "/resume/" },
  { label: "Apps", href: "/apps/" },
] as const;
