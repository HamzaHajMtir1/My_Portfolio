import type { Flow } from "@/components/diagrams/types";
import type { TechId } from "@/data/tech";

export interface LifecycleStage {
  id: string;
  label: string;
  headline: string;
  description: string;
  techs: TechId[];
  /** Slugs from projects.ts that illustrate this stage. */
  projects?: string[];
  tone: Flow;
}

/**
 * The lifecycle track in the About section:
 * Learn → Build → Deploy → Automate → Secure → Scale.
 */
export const LIFECYCLE: LifecycleStage[] = [
  {
    id: "learn",
    label: "Learn",
    headline: "Foundations first",
    description:
      "Software engineering degree, then a master's in data science and an engineering track in cloud computing. Languages and fundamentals before frameworks.",
    techs: ["java", "python", "c", "php", "typescript", "linux"],
    tone: "neutral",
  },
  {
    id: "build",
    label: "Build",
    headline: "Products people actually use",
    description:
      "Web and mobile applications for student organisations, companies and hackathons: React and Next.js front ends, Spring Boot and Node.js APIs, relational data.",
    techs: [
      "react",
      "nextjs",
      "angular",
      "tailwind",
      "spring-boot",
      "nodejs",
      "postgresql",
    ],
    projects: ["taktak", "wie-empowerment", "ias-pes-isimm", "promolab"],
    tone: "traffic",
  },
  {
    id: "deploy",
    label: "Deploy",
    headline: "From laptop to cloud",
    description:
      "Containerised services on Azure, static and server-rendered sites on Vercel. The deployment target is part of the design, not an afterthought.",
    techs: ["docker", "azure", "vercel", "linux"],
    projects: ["taktak", "wie-empowerment", "ieee-sight-day-congress"],
    tone: "delivery",
  },
  {
    id: "automate",
    label: "Automate",
    headline: "Pipelines and infrastructure as code",
    description:
      "GitHub Actions workflows that build, test and ship; Terraform modules that provision the platform they ship to.",
    techs: ["github-actions", "terraform", "cicd", "git"],
    projects: ["taktak"],
    tone: "delivery",
  },
  {
    id: "secure",
    label: "Secure",
    headline: "Security as a gate, not a phase",
    description:
      "Static analysis, vulnerability scanning and software bills of materials inside the pipeline; secrets kept in a vault rather than in code.",
    techs: ["sonarqube", "trivy", "sbom", "devsecops", "keyvault"],
    tone: "delivery",
  },
  {
    id: "scale",
    label: "Scale",
    headline: "Orchestrate and observe",
    description:
      "Kubernetes on Azure AKS with a private registry, metrics in Prometheus and dashboards in Grafana. Systems that can grow without being rebuilt.",
    techs: ["kubernetes", "aks", "acr", "prometheus", "grafana"],
    tone: "traffic",
  },
];
