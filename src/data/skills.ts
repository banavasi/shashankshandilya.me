export interface SkillGroup {
  group: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    group: "CI/CD, cloud and supply chain",
    items: ["GitHub Actions", "GitHub CLI (gh)", "GitHub Apps", "Self-hosted runners", "Azure", "Bicep", "Container Apps", "App Service", "ACR", "Key Vault", "Entra ID", "PIM", "Private networking", "KEDA", "Data Factory", "Trivy", "Notation image signing", "Microsoft Defender", "AWS", "Kubernetes", "Docker", "Terraform", "Serverless"],
  },
  { group: "Languages", items: ["C#", "SQL (T-SQL)", "Bash", "PowerShell", "Python", "TypeScript", "JavaScript", "Go", "Rust", "C"] },
  {
    group: "AI and agentic systems",
    items: ["LangChain", "LangGraph", "CrewAI", "OpenAI API", "Claude API", "GraphRAG", "RAG", "Agent orchestration", "Prompt engineering", "AI agent tooling (Claude Code, Codex)"],
  },
  { group: "Frontend and web", items: ["React", "Next.js", "Vue.js", "Astro", "Bootstrap", "Tailwind CSS"] },
  { group: "Backend and data", items: [".NET", "SQL Server", "EF Core", "Node.js", "FastAPI", "Express", "PostgreSQL", "MongoDB", "Redis"] },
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
