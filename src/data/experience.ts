export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string;
  summary?: string;
  highlights?: string[];
}

// NOTE: role titles/dates come from the old portfolio site; the OneOrigin end date (Aug 2026) comes from the owner's facts. TODO: owner to confirm exact titles and dates.
export const EXPERIENCE: Experience[] = [
  {
    company: "Anton Intelligence",
    role: "Senior Tech Lead",
    start: "Aug 2026",
    end: "Present",
    summary: "Leading technical delivery and platform engineering for a healthcare claims and rebate platform.",
    highlights: [
      "Leading the move of the platform's build, CI/CD and deployments to a new Azure tenant before a fixed retirement date (in progress), keeping work that touches sensitive health data on private, in-tenant runners.",
      "Built the hotfix release lane for a production .NET / SQL Server platform: baseline databases, migration ordering and security-scan gates (Trivy, Microsoft Defender).",
      "Built a signed-image supply chain: container images are signed in the pipeline with a Key Vault certificate and verified at deploy against a trust store kept in the repo.",
      "Replaced broad org-admin access with a least-privilege GitHub App (three permissions) and narrowly scoped roles.",
      "Benchmarked CI runners on a 22-job test run: about 9 minutes on larger GitHub-hosted runners against about 50 on capped self-hosted ones. Cut a local database build from 256 s to 27 s.",
      "Authored Azure infrastructure-as-code in Bicep for environment stamps, private networking, Key Vault, Container Apps jobs and self-hosted runner pools.",
      "Designed a 38-step, two-role go-live runbook and verifier; its tests caught all 77 deliberately broken versions.",
    ],
  },
  {
    company: "OneOrigin",
    role: "Full-Stack & Agentic Systems Solution Architect",
    start: "2025",
    end: "Aug 2026",
    highlights: [
      "Pioneered agentic AI platform architecture using LangChain/LangGraph and CrewAI, orchestrating multi-agent workflows that process 10K+ documents daily",
      "Led an 8-engineer team building GraphRAG knowledge systems, intelligent document processing, and autonomous decision-making pipelines",
      "Designed client-facing agentic solutions integrating Claude, OpenAI, and custom agent frameworks, accelerating transcript evaluation 3x",
      "Established agent evaluation frameworks and guardrail systems ensuring reliable autonomous operations at enterprise scale",
    ],
  },
  {
    company: "OneOrigin",
    role: "Senior Technical Lead",
    start: "2023",
    end: "2025",
    highlights: [
      "Architected and scaled cloud/web platforms serving thousands of users, boosting release velocity by 40%",
      "Built AI automation frameworks that reduced manual operations by 60% through intelligent process optimization",
      "Designed multi-tenant systems with enterprise-grade security, serving 50K+ users with 99.9% uptime SLA",
      "Mentored 10+ engineers into strategic technical leaders and established org-wide engineering standards",
    ],
  },
  {
    company: "OneOrigin",
    role: "Senior Software Engineer",
    start: "2022",
    end: "2023",
    highlights: [
      "Migrated monolithic applications to microservices architecture, cutting deployment cycles by 50%",
      "Integrated AI modules for intelligent automation and predictive insights, increasing UX engagement by 25%",
      "Optimized CI/CD pipelines and observability stack, reducing mean time to resolution by 40%",
    ],
  },
  {
    company: "OneOrigin",
    role: "Technical Team Lead",
    start: "2020",
    end: "2022",
    summary: "Led distributed teams across time zones building and maintaining high-availability systems with 50K+ active users and a 99.9% uptime SLA. Reduced production incidents by 35%.",
  },
  {
    company: "OneOrigin",
    role: "Software Engineer",
    start: "2018",
    end: "2020",
    summary: "Developed full-stack features for enterprise platforms, focusing on performance, accessibility and user experience, using React, TypeScript and modern CSS frameworks.",
  },
  {
    company: "OneOrigin",
    role: "UI Developer",
    start: "Jun 2017",
    end: "2018",
    summary: "Started at OneOrigin on front-end development, building pixel-perfect UI components that met WCAG AA.",
  },
  {
    company: "cityon.net",
    role: "Intern, UI Development",
    start: "2016",
    end: "2016",
    summary: "My first professional experience: web development fundamentals and collaborative software engineering.",
  },
];
