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
    summary: "Leading 5 engineers on an AI model in the pharma sector.",
    // TODO: add achievement bullets for Anton Intelligence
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
