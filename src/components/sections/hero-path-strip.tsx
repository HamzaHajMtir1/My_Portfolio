import { useId } from "react";

import { ChevronRight } from "lucide-react";

import Reveal from "@/components/ui/reveal";
import TechIcon from "@/components/ui/tech-icon";
import { type TechId } from "@/data/tech";
import { classNames } from "@/utility/classNames";

type PathTone = "traffic" | "delivery";

interface PathStep {
  id: TechId;
  label: string;
}

/** Runtime path (blue): user → ingress → frontend → API → database. */
const RUNTIME_PATH: readonly PathStep[] = [
  { id: "user", label: "User" },
  { id: "ingress", label: "Ingress" },
  { id: "nextjs", label: "Frontend" },
  { id: "spring-boot", label: "API" },
  { id: "postgresql", label: "Database" },
];

/** Delivery path (ember): CI → scan → image → registry → deploy. */
const DELIVERY_PATH: readonly PathStep[] = [
  { id: "github-actions", label: "CI" },
  { id: "trivy", label: "Scan" },
  { id: "docker", label: "Image" },
  { id: "acr", label: "Registry" },
  { id: "kubernetes", label: "Deploy" },
];

const toneStyles: Record<
  PathTone,
  { dot: string; line: string; arrow: string }
> = {
  traffic: {
    dot: "bg-accent",
    line: "bg-accent/60",
    arrow: "text-accent/70",
  },
  delivery: {
    dot: "bg-ember",
    line: "bg-ember/60",
    arrow: "text-ember/70",
  },
};

interface PathRowProps {
  label: string;
  tone: PathTone;
  steps: readonly PathStep[];
}

/**
 * A horizontally scrollable chain of chips joined by tone-colored connectors.
 * The row bleeds to the container edges so it scrolls edge to edge on phones.
 */
function PathRow({ label, tone, steps }: PathRowProps) {
  const labelId = useId();
  const tones = toneStyles[tone];
  return (
    <div>
      <p
        id={labelId}
        className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
      >
        <span
          aria-hidden
          className={classNames("h-1.5 w-1.5 rounded-full", tones.dot)}
        />
        {label}
      </p>
      <ol
        aria-labelledby={labelId}
        tabIndex={0}
        className="scrollbar-thin -mx-5 flex snap-x scroll-pl-5 items-center overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-pl-8 sm:px-8"
      >
        {steps.map((step, index) => (
          <li key={step.id} className="flex shrink-0 snap-start items-center">
            <span className="flex items-center gap-2 rounded-sm border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground">
              <TechIcon
                id={step.id}
                size={14}
                className="text-muted-foreground"
              />
              {step.label}
            </span>
            {index < steps.length - 1 && (
              <span aria-hidden className="flex items-center">
                <span className={classNames("h-px w-6", tones.line)} />
                <ChevronRight
                  size={10}
                  strokeWidth={2.5}
                  className={classNames("-ml-1 shrink-0", tones.arrow)}
                />
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export interface HeroPathStripProps {
  className?: string;
}

/**
 * Small-screen stand-in for the topology graph: the two paths of the
 * ecosystem as compact chip rows.
 */
export default function HeroPathStrip({ className }: HeroPathStripProps) {
  return (
    <Reveal
      immediate
      delay={0.45}
      className={classNames("space-y-5", className)}
    >
      <PathRow label="Runtime path" tone="traffic" steps={RUNTIME_PATH} />
      <PathRow label="Delivery path" tone="delivery" steps={DELIVERY_PATH} />
    </Reveal>
  );
}
