import type { Flow } from "@/components/diagrams/types";
import type { TechId } from "@/data/tech";

export type PipelinePhase = "integrate" | "verify" | "package" | "ship";

export interface PipelineStage {
  id: string;
  /** Short label shown on the track. */
  label: string;
  /** Tool(s) used at this stage. */
  tool: string;
  tech: TechId;
  phase: PipelinePhase;
  /** What happens at this stage. */
  what: string;
  /** What it guarantees for the system. */
  why: string;
  /** Extra tools or checks listed in the detail panel. */
  checks?: string[];
  flow: Flow;
}

export const PIPELINE_PHASES: Record<
  PipelinePhase,
  { label: string; description: string }
> = {
  integrate: {
    label: "Integrate",
    description: "Code becomes a reviewed, tested change.",
  },
  verify: {
    label: "Verify",
    description: "Quality and security gates that can fail the build.",
  },
  package: {
    label: "Package",
    description: "One immutable artifact for every environment.",
  },
  ship: {
    label: "Ship",
    description: "Declarative rollout onto provisioned infrastructure.",
  },
};

/**
 * The delivery pipeline I design around. Stages are capabilities, not a
 * claim about one specific project; see the projects section for what each
 * project actually used.
 */
export const PIPELINE: PipelineStage[] = [
  {
    id: "code",
    label: "Code",
    tool: "TypeScript · Java",
    tech: "code",
    phase: "integrate",
    what: "Small, focused changes on a feature branch with a clear commit history.",
    why: "Readable diffs make review real and rollbacks cheap.",
    flow: "delivery",
  },
  {
    id: "git",
    label: "Git",
    tool: "GitHub · pull requests",
    tech: "github",
    phase: "integrate",
    what: "Pull requests with protected branches; nothing lands on main without a green pipeline.",
    why: "Every production change is traceable to a reviewed commit.",
    flow: "delivery",
  },
  {
    id: "ci",
    label: "CI",
    tool: "GitHub Actions",
    tech: "github-actions",
    phase: "integrate",
    what: "Workflows run on every push: install, lint, type-check, build.",
    why: 'The pipeline is the single definition of "it works".',
    checks: ["Lint", "Type-check", "Build"],
    flow: "delivery",
  },
  {
    id: "test",
    label: "Test",
    tool: "Unit · integration",
    tech: "test",
    phase: "integrate",
    what: "Automated tests run in CI against a disposable environment.",
    why: "Regressions are caught before an image is ever built.",
    flow: "delivery",
  },
  {
    id: "sonarqube",
    label: "SonarQube",
    tool: "Code quality",
    tech: "sonarqube",
    phase: "verify",
    what: "Static analysis for bugs, code smells, duplication and coverage with a quality gate.",
    why: "Maintainability is measured, not assumed.",
    checks: ["Quality gate", "Coverage", "Duplication"],
    flow: "delivery",
  },
  {
    id: "security-scan",
    label: "Security scan",
    tool: "Trivy · SBOM",
    tech: "trivy",
    phase: "verify",
    what: "Dependency and container scanning; a software bill of materials is generated for every build.",
    why: "Known vulnerabilities block the release instead of reaching production.",
    checks: ["CVE scan", "Misconfiguration", "SBOM"],
    flow: "delivery",
  },
  {
    id: "build-image",
    label: "Build image",
    tool: "Docker",
    tech: "docker",
    phase: "package",
    what: "Multi-stage Dockerfile produces a small, non-root runtime image.",
    why: 'Identical artifact in staging and production; no "works on my machine".',
    checks: ["Multi-stage build", "Non-root user", "Pinned base image"],
    flow: "delivery",
  },
  {
    id: "container",
    label: "Container",
    tool: "Azure Container Registry",
    tech: "acr",
    phase: "package",
    what: "Images are tagged with the commit SHA and pushed to a private registry.",
    why: "Any running version can be traced back to its exact source.",
    flow: "delivery",
  },
  {
    id: "deploy",
    label: "Deploy",
    tool: "Kubernetes · Terraform",
    tech: "kubernetes",
    phase: "ship",
    what: "Terraform provisions the platform; Kubernetes manifests roll out the new image with health probes.",
    why: "Infrastructure and rollout are declarative, reviewable and repeatable.",
    checks: ["Rolling update", "Readiness probes", "Infrastructure as Code"],
    flow: "delivery",
  },
  {
    id: "cloud",
    label: "Cloud",
    tool: "Azure AKS",
    tech: "azure",
    phase: "ship",
    what: "The application serves traffic on a managed cluster with secrets from Key Vault.",
    why: "This is where delivery ends and runtime traffic begins.",
    checks: ["AKS", "Key Vault", "Private networking"],
    flow: "traffic",
  },
];

/** Tool → responsibility summary, used for the quick legend under the track. */
export const PIPELINE_LEGEND: { tech: TechId; role: string }[] = [
  { tech: "sonarqube", role: "Code quality" },
  { tech: "trivy", role: "Vulnerability scanning" },
  { tech: "docker", role: "Containerization" },
  { tech: "terraform", role: "Infrastructure as Code" },
  { tech: "kubernetes", role: "Orchestration" },
  { tech: "azure", role: "Cloud infrastructure" },
];
