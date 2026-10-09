import type { Flow } from "@/components/diagrams/types";
import type { TechId } from "@/data/tech";

export interface StackCategory {
  id: string;
  label: string;
  /** Lifecycle verb this category serves. */
  verb: "build" | "containerize" | "deploy" | "secure" | "monitor" | "operate";
  description: string;
  techs: TechId[];
  tone: Flow;
}

/** Curated stack, grouped by responsibility. */
export const STACK: StackCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    verb: "build",
    description: "Interfaces that stay fast and accessible as they grow.",
    techs: ["react", "nextjs", "angular", "tailwind"],
    tone: "traffic",
  },
  {
    id: "backend",
    label: "Backend",
    verb: "build",
    description: "Typed services with clear API contracts and relational data.",
    techs: ["spring-boot", "nodejs", "rest", "postgresql"],
    tone: "traffic",
  },
  {
    id: "cloud",
    label: "Cloud",
    verb: "deploy",
    description: "Managed Azure services for compute, images and secrets.",
    techs: ["azure", "aks", "acr", "keyvault"],
    tone: "traffic",
  },
  {
    id: "devops",
    label: "DevOps",
    verb: "containerize",
    description:
      "Containers, orchestration and infrastructure defined as code.",
    techs: ["docker", "kubernetes", "terraform", "github-actions", "cicd"],
    tone: "delivery",
  },
  {
    id: "security",
    label: "Security",
    verb: "secure",
    description: "Quality and vulnerability gates inside the pipeline.",
    techs: ["sonarqube", "trivy", "devsecops", "sbom"],
    tone: "delivery",
  },
  {
    id: "tools",
    label: "Tools",
    verb: "operate",
    description: "Day-to-day tooling for shipping and collaborating.",
    techs: ["git", "linux", "jira", "notion", "vercel"],
    tone: "neutral",
  },
];

/** Technologies used in past projects that are not part of the core stack. */
export const ALSO_WORKED_WITH: TechId[] = [
  "typescript",
  "python",
  "django",
  "java",
  "php",
  "c",
  "bootstrap",
  "prisma",
  "mysql",
  "mongodb",
  "jenkins",
  "prometheus",
  "grafana",
  "aws",
  "wordpress",
  "odoo",
];

export const STACK_VERB_LABELS: Record<StackCategory["verb"], string> = {
  build: "Build",
  containerize: "Containerize",
  deploy: "Deploy",
  secure: "Secure",
  monitor: "Monitor",
  operate: "Operate",
};
