import type { Graph } from "@/components/diagrams/types";

/**
 * Reference architecture: how I run a cloud-native application on Azure.
 * This is a pattern, not a claim about a specific production system.
 */
export const CLOUD_ARCHITECTURE: Graph = {
  viewBox: { w: 800, h: 540 },
  description:
    "Reference Azure architecture: user traffic enters through an ingress controller into an AKS cluster running frontend and API pods, the API talks to a managed PostgreSQL database and reads secrets from Key Vault, observability runs inside the cluster, images are pulled from a container registry and the platform is provisioned with Terraform.",
  groups: [
    {
      id: "azure",
      label: "Microsoft Azure · resource group",
      tech: "azure",
      x: 170,
      y: 84,
      w: 560,
      h: 440,
    },
    {
      id: "aks",
      label: "AKS cluster · node pool",
      tech: "aks",
      x: 190,
      y: 176,
      w: 520,
      h: 208,
      nested: true,
    },
    {
      id: "managed",
      label: "Managed services · private endpoints",
      x: 190,
      y: 412,
      w: 520,
      h: 96,
      nested: true,
    },
  ],
  nodes: [
    {
      id: "user",
      label: "User",
      tech: "user",
      x: 450,
      y: 34,
      ghost: true,
      tone: "traffic",
      tooltip: "Public DNS name, HTTPS only.",
    },
    {
      id: "ingress",
      label: "Ingress controller",
      sublabel: "TLS termination",
      tech: "ingress",
      x: 450,
      y: 128,
      w: 150,
      tone: "traffic",
      tooltip:
        "Single entry point. Terminates TLS, applies routing rules and rate limits per host and path.",
    },
    {
      id: "frontend",
      label: "Frontend pods",
      sublabel: "Next.js · n replicas",
      tech: "nextjs",
      x: 300,
      y: 238,
      w: 140,
      tone: "traffic",
      tooltip:
        "Stateless UI deployment. Replica count is driven by a horizontal pod autoscaler.",
    },
    {
      id: "api",
      label: "API pods",
      sublabel: "Spring Boot · n replicas",
      tech: "spring-boot",
      x: 560,
      y: 238,
      w: 150,
      tone: "traffic",
      tooltip:
        "Business logic behind a ClusterIP service. Readiness probes gate traffic during rollouts.",
    },
    {
      id: "obs",
      label: "Observability",
      sublabel: "Prometheus · Grafana",
      tech: "prometheus",
      x: 560,
      y: 336,
      w: 150,
      kind: "platform",
      tooltip:
        "Metrics scraped from pods and nodes, dashboards and alert rules live in the cluster.",
    },
    {
      id: "db",
      label: "PostgreSQL",
      sublabel: "managed · private",
      tech: "postgresql",
      x: 300,
      y: 460,
      w: 140,
      tone: "traffic",
      tooltip:
        "Managed database reachable only through a private endpoint inside the virtual network.",
    },
    {
      id: "keyvault",
      label: "Key Vault",
      sublabel: "secrets · certificates",
      tech: "keyvault",
      x: 560,
      y: 460,
      w: 150,
      tone: "traffic",
      tooltip:
        "Secrets are mounted into pods at runtime; nothing sensitive is baked into images.",
    },
    {
      id: "registry",
      label: "Registry",
      sublabel: "Azure ACR",
      tech: "acr",
      x: 80,
      y: 280,
      w: 120,
      tone: "delivery",
      tooltip:
        "Signed, versioned images pulled by the cluster on each rollout.",
    },
    {
      id: "terraform",
      label: "Terraform",
      sublabel: "infrastructure as code",
      tech: "terraform",
      x: 80,
      y: 460,
      w: 120,
      tone: "delivery",
      tooltip:
        "Resource group, cluster, registry, database and vault are declared, reviewed and applied from code.",
    },
  ],
  edges: [
    {
      from: "user",
      to: "ingress",
      flow: "traffic",
      packets: 2,
    },
    { from: "ingress", to: "frontend", flow: "traffic" },
    { from: "ingress", to: "api", flow: "traffic" },
    { from: "frontend", to: "api", flow: "traffic", dashed: true },
    { from: "api", to: "db", flow: "traffic" },
    {
      from: "api",
      to: "keyvault",
      flow: "traffic",
      dashed: true,
      label: "secrets",
    },
    { from: "api", to: "obs", flow: "neutral", dashed: true, packets: 0 },
    { from: "registry", to: "aks", flow: "delivery", label: "pull" },
    { from: "terraform", to: "azure", flow: "delivery", label: "provision" },
  ],
  mobile: {
    primary: ["user", "ingress", "frontend", "api", "db"],
    aside: ["keyvault", "obs", "registry", "terraform"],
  },
};
