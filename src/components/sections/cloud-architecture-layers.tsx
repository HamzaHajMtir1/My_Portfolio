import { Pin } from "lucide-react";

import { CLOUD_ARCHITECTURE } from "@/data/cloud-architecture";
import { classNames } from "@/utility/classNames";

/**
 * Layer list and principle cards for the cloud reference-architecture
 * section. Copy describes the pattern, never a track record.
 */
export type LayerTone = "accent" | "ember" | "neutral";

export interface Layer {
  id: string;
  label: string;
  /** Node ids from CLOUD_ARCHITECTURE; the first one drives the diagram. */
  nodes: string[];
  summary: string;
  tone: LayerTone;
}

export const LAYERS: Layer[] = [
  {
    id: "edge",
    label: "Edge",
    nodes: ["ingress"],
    summary: "TLS termination, routing rules, per-host rate limits.",
    tone: "accent",
  },
  {
    id: "compute",
    label: "Compute",
    nodes: ["frontend", "api"],
    summary:
      "Stateless deployments on AKS; replicas follow load via HPA; readiness probes gate rollouts.",
    tone: "accent",
  },
  {
    id: "data",
    label: "Data",
    nodes: ["db"],
    summary: "Managed PostgreSQL reachable only through a private endpoint.",
    tone: "accent",
  },
  {
    id: "secrets",
    label: "Secrets",
    nodes: ["keyvault"],
    summary:
      "Key Vault mounts secrets into pods at runtime; images stay clean.",
    tone: "accent",
  },
  {
    id: "delivery",
    label: "Delivery",
    nodes: ["registry", "terraform"],
    summary:
      "Images pulled from a private registry; the platform itself is Terraform code.",
    tone: "ember",
  },
  {
    id: "observability",
    label: "Observability",
    nodes: ["obs"],
    summary:
      "Prometheus scrapes pods and nodes; Grafana dashboards and alert rules.",
    tone: "neutral",
  },
];

export const PRINCIPLES = [
  {
    title: "Immutable images",
    body: "Every rollout ships a versioned image from the registry; nothing is patched on a running node.",
  },
  {
    title: "Private by default",
    body: "Data and secrets sit behind private endpoints; only the ingress has a public address.",
  },
  {
    title: "Declared, not clicked",
    body: "Cluster, registry, database and vault are Terraform code, reviewed before it is applied.",
  },
];

const DOT: Record<LayerTone, string> = {
  accent: "bg-accent",
  ember: "bg-ember",
  neutral: "bg-subtle",
};

const NODE_LABELS = new Map(
  CLOUD_ARCHITECTURE.nodes.map((n) => [n.id, n.label]),
);

export interface LayerRowProps {
  layer: Layer;
  /** The diagram's active node belongs to this layer. */
  active: boolean;
  /** Pinned by click / Enter; survives hover and focus leaving the row. */
  pinned: boolean;
  onHover: (id: string | null) => void; // eslint-disable-line no-unused-vars
  onToggle: () => void;
}

export function LayerRow({
  layer,
  active,
  pinned,
  onHover,
  onToggle,
}: LayerRowProps) {
  const labelId = `cloud-layer-${layer.id}-label`;
  const summaryId = `cloud-layer-${layer.id}-summary`;
  const first = layer.nodes[0];
  return (
    <button
      type="button"
      aria-pressed={pinned}
      aria-labelledby={labelId}
      aria-describedby={summaryId}
      data-active={active ? "true" : undefined}
      className={classNames(
        "flex w-full items-start gap-3 rounded-md border border-transparent px-3.5 py-3 text-left transition-[border-color,background-color] duration-200 ease-out",
        "hover:border-border hover:bg-surface/60",
        "data-[active=true]:border-border-strong data-[active=true]:bg-surface",
      )}
      onMouseEnter={() => onHover(first)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(first)}
      onBlur={() => onHover(null)}
      onClick={onToggle}
    >
      <span
        aria-hidden
        className={classNames(
          "mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full",
          DOT[layer.tone],
        )}
      />
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-3">
          <span id={labelId} className="text-sm font-semibold text-foreground">
            {layer.label}
          </span>
          {pinned && (
            <Pin
              aria-hidden
              className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
            />
          )}
        </span>
        <span
          id={summaryId}
          className="mt-1 block text-xs leading-relaxed text-muted-foreground"
        >
          {layer.summary}
        </span>
        <span className="mt-1.5 block font-mono text-[10.5px] tracking-[0.02em] text-subtle">
          {layer.nodes.map((id) => NODE_LABELS.get(id) ?? id).join(" · ")}
        </span>
      </span>
    </button>
  );
}
