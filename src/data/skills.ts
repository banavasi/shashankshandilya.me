export interface SkillGroup {
  group: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Go", "Rust", "C", "SQL"] },
  {
    group: "AI and agentic systems",
    items: ["LangChain", "LangGraph", "CrewAI", "OpenAI API", "Claude API", "GraphRAG", "RAG", "Agent orchestration", "Prompt engineering"],
  },
  { group: "Frontend and web", items: ["React", "Next.js", "Vue.js", "Astro", "Bootstrap", "Tailwind CSS"] },
  { group: "Backend and data", items: ["Node.js", "FastAPI", "Express", "PostgreSQL", "MongoDB", "Redis"] },
  {
    group: "Cloud and infrastructure",
    items: ["AWS", "Kubernetes", "Docker", "Terraform", "Serverless", "GitHub Actions", "CI/CD"],
  },
  {
    group: "Observability and testing",
    items: ["Datadog", "Grafana", "Prometheus", "Sentry", "Playwright", "Jest", "Cypress", "Vitest", "TDD"],
  },
  {
    group: "Architecture and leadership",
    items: [
      "Microservices",
      "Event-driven architecture",
      "Multi-agent systems",
      "Domain-driven design",
      "API design",
      "Multi-tenant systems",
      "Solutions architecture",
      "Technical leadership",
      "Mentoring",
      "Agile/Scrum",
    ],
  },
  { group: "Security", items: ["OWASP Top 10", "OAuth 2.0", "JWT"] },
];

export const SPOKEN_LANGUAGES: string[] = ["English", "Hindi", "Marathi"];
