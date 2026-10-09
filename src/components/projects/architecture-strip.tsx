import { Fragment } from "react";

import type { Graph } from "@/components/diagrams/types";
import TechIcon from "@/components/ui/tech-icon";
import { TECH, type TechId } from "@/data/tech";
import { classNames } from "@/utility/classNames";

export interface ArchitectureStripProps {
  graph?: Graph;
  /** Fallback when the graph has no primary path with icons. */
  stack: TechId[];
  className?: string;
}

const MAX_NODES = 5;

/** Tech ids along the graph's primary (runtime) path, or the stack when there is none. */
export function stripTechIds(
  graph: Graph | undefined,
  stack: TechId[],
): TechId[] {
  const primary = graph?.mobile?.primary ?? [];
  const fromGraph = primary
    .map((id) => graph?.nodes.find((n) => n.id === id)?.tech)
    .filter((tech): tech is TechId => Boolean(tech));
  return (fromGraph.length > 0 ? fromGraph : stack).slice(0, MAX_NODES);
}

const PACKET =
  "motion-safe:group-hover:animate-strip-packet motion-safe:group-focus-within:animate-strip-packet";

/**
 * Miniature of the runtime path: icon squares joined by short lines. Inside a
 * `.group` (the card) the lines turn blue on hover and a packet slides along
 * each one, echoing the full diagrams.
 */
export default function ArchitectureStrip({
  graph,
  stack,
  className,
}: ArchitectureStripProps) {
  const ids = stripTechIds(graph, stack);
  if (ids.length === 0) return null;
  const label = ids.map((id) => TECH[id].name).join(", then ");

  return (
    <div
      role="img"
      aria-label={`Runtime path: ${label}`}
      className={classNames("flex items-center", className)}
    >
      {ids.map((id, i) => (
        <Fragment key={`${id}-${i}`}>
          {i > 0 && (
            <span
              aria-hidden
              className="relative h-px w-4 shrink-0 bg-border-strong transition-colors duration-300 group-focus-within:bg-accent group-hover:bg-accent"
            >
              <span
                className={classNames(
                  "absolute -top-[1.5px] left-0 h-1 w-1 rounded-full bg-accent opacity-0",
                  PACKET,
                )}
                style={{ animationDelay: `${(i - 1) * 0.18}s` }}
              />
            </span>
          )}
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-border bg-surface-2">
            <TechIcon id={id} size={14} />
          </span>
        </Fragment>
      ))}
    </div>
  );
}
