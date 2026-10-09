import { useMemo } from "react";

import { ArrowDown } from "lucide-react";

import type { Graph } from "@/components/diagrams/types";
import { flowColorVar, indexNodes } from "@/components/diagrams/graph-utils";
import TechIcon from "@/components/ui/tech-icon";
import { classNames } from "@/utility/classNames";

export interface ArchitectureFlowProps {
  graph: Graph;
  className?: string;
}

/**
 * Small-screen version of a diagram: the primary path as a vertical flow with
 * colored connectors, and supporting nodes as compact chips. No SVG layout,
 * no hover requirements; tooltips become visible descriptions.
 */
export default function ArchitectureFlow({
  graph,
  className,
}: ArchitectureFlowProps) {
  const nodeMap = useMemo(() => indexNodes(graph), [graph]);
  const primary = graph.mobile?.primary ?? graph.nodes.map((n) => n.id);
  const aside = graph.mobile?.aside ?? [];

  const edgeFlow = (from: string, to: string) => {
    const e =
      graph.edges.find((x) => x.from === from && x.to === to) ??
      graph.edges.find((x) => x.from === to && x.to === from);
    return e?.flow ?? "neutral";
  };

  return (
    <div className={classNames("w-full", className)}>
      <ol className="relative flex flex-col" aria-label={graph.description}>
        {primary.map((id, i) => {
          const n = nodeMap.get(id);
          if (!n) return null;
          const next = primary[i + 1];
          const flow = next ? edgeFlow(id, next) : "neutral";
          const color = flowColorVar(n.tone ?? "neutral");
          return (
            <li key={id} className="relative flex flex-col">
              <div className="panel flex items-start gap-3 px-3.5 py-3">
                {n.tech && (
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-border bg-surface-2">
                    <TechIcon id={n.tech} size={16} color />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-sm font-semibold text-foreground">
                      {n.label}
                    </span>
                    {n.sublabel && (
                      <span className="font-mono text-[10.5px] text-muted-foreground">
                        {n.sublabel}
                      </span>
                    )}
                  </div>
                  {n.tooltip && (
                    <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                      {n.tooltip}
                    </p>
                  )}
                  {n.details && (
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">
                      {n.details.map((d) => (
                        <li
                          key={d}
                          className="rounded-sm border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-foreground/90"
                        >
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {(n.tone === "traffic" || n.tone === "delivery") && (
                  <span
                    aria-hidden
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                    style={{ background: color }}
                  />
                )}
              </div>
              {next && (
                <div
                  aria-hidden
                  className="flex h-8 items-center justify-center"
                >
                  <span
                    className="relative flex h-full w-px items-center justify-center"
                    style={{
                      background:
                        flow === "neutral"
                          ? "hsl(var(--border-strong))"
                          : flowColorVar(flow),
                      opacity: flow === "neutral" ? 1 : 0.7,
                    }}
                  >
                    <ArrowDown
                      className="absolute -bottom-1 h-3 w-3"
                      style={{
                        color:
                          flow === "neutral"
                            ? "hsl(var(--border-strong))"
                            : flowColorVar(flow),
                      }}
                    />
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {aside.length > 0 && (
        <div className="mt-5">
          <p className="eyebrow">Also in the loop</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {aside.map((id) => {
              const n = nodeMap.get(id);
              if (!n) return null;
              const color = flowColorVar(n.tone ?? "neutral");
              return (
                <li
                  key={id}
                  className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-2.5 py-1.5"
                  title={n.tooltip}
                >
                  {(n.tone === "traffic" || n.tone === "delivery") && (
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: color }}
                    />
                  )}
                  {n.tech && <TechIcon id={n.tech} size={14} color />}
                  <span className="text-xs font-medium text-foreground">
                    {n.label}
                  </span>
                  {n.sublabel && (
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {n.sublabel}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
