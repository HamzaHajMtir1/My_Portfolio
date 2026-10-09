import { type KeyboardEvent, type ReactNode } from "react";

import {
  AnimatePresence,
  motion,
  useTransform,
  type MotionValue,
  type Transition,
} from "framer-motion";
import { Check } from "lucide-react";

import Badge from "@/components/ui/badge";
import StatusDot from "@/components/ui/status-dot";
import TechIcon from "@/components/ui/tech-icon";
import {
  PIPELINE,
  PIPELINE_PHASES,
  type PipelinePhase,
  type PipelineStage,
} from "@/data/pipeline";
import { EASE_OUT } from "@/lib/motion";
import { classNames } from "@/utility/classNames";

export const STAGES = PIPELINE.length;
export const LAST = STAGES - 1;
/** The tablet track wraps into rows of this many stages. */
export const TABLET_COLS = 5;

/** Phases in track order with the stage span each one covers. */
export const PHASES = (Object.keys(PIPELINE_PHASES) as PipelinePhase[])
  .map((id) => ({
    id,
    ...PIPELINE_PHASES[id],
    start: PIPELINE.findIndex((s) => s.phase === id),
    span: PIPELINE.filter((s) => s.phase === id).length,
  }))
  .filter((p) => p.span > 0);

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */

export interface StageButtonProps {
  stage: PipelineStage;
  index: number;
  /** Spring-smoothed scroll progress across the whole track (0-1). */
  fill: MotionValue<number>;
  motionSafe: boolean;
  reached: boolean;
  selected: boolean;
  onSelect: (id: string) => void; // eslint-disable-line no-unused-vars
  /** Roving-tabindex keyboard navigation, shared by every stage button. */
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void; // eslint-disable-line no-unused-vars
  /** Mobile-only slot rendered under the row (inline detail panel). */
  children?: ReactNode;
}

/**
 * One stage of the track: its slice of the base line (horizontal on md+,
 * vertical on mobile), the scroll-driven fill and the node button.
 */
export function StageButton({
  stage,
  index,
  fill,
  motionSafe,
  reached,
  selected,
  onSelect,
  onKeyDown,
  children,
}: StageButtonProps) {
  const traffic = stage.flow === "traffic";
  const first = index === 0;
  const last = index === LAST;
  // Edge slices only run between the node center and the cell edge, so they
  // cover half the distance and move twice as fast to keep the front linear.
  const slice = useTransform(fill, (v) => {
    let p = v * STAGES - index;
    if (first) p = (p - 0.5) * 2;
    else if (last) p *= 2;
    return Math.min(1, Math.max(0, p));
  });
  const phaseStart = PHASES.find((p) => p.start === index);
  const lineTone = traffic ? "bg-accent" : "bg-ember";
  const nodeTone = traffic
    ? "border-accent text-accent"
    : "border-ember text-ember";
  const horizontal = classNames(
    "absolute left-0 right-0 -mt-px hidden h-0.5 md:top-11 md:block lg:top-5",
    first && "md:left-1/2",
    last && "md:right-1/2",
    index === TABLET_COLS - 1 && "md:right-1/2 lg:right-0",
    index === TABLET_COLS && "md:left-1/2 lg:left-0",
  );
  const vertical = classNames(
    "absolute left-5 -ml-px w-0.5 md:hidden",
    first ? "top-7" : "top-0",
    last ? "h-7" : "bottom-0",
  );

  return (
    <li className="relative flex flex-col">
      <span aria-hidden className={classNames(horizontal, "bg-border")} />
      <motion.span
        aria-hidden
        className={classNames(horizontal, "origin-left", lineTone)}
        style={{ scaleX: motionSafe ? slice : 1 }}
      />
      <span aria-hidden className={classNames(vertical, "bg-border")} />
      <motion.span
        aria-hidden
        className={classNames(vertical, "origin-top", lineTone)}
        style={{ scaleY: motionSafe ? slice : 1 }}
      />
      {/* Tablet only: phase marker above the first stage of each phase. */}
      <span className="eyebrow mb-2 hidden h-4 text-center text-[10px] md:block lg:hidden">
        {phaseStart?.label}
      </span>
      <button
        type="button"
        data-stage={stage.id}
        data-active={reached ? "true" : "false"}
        aria-pressed={selected}
        tabIndex={selected ? 0 : -1}
        onClick={() => onSelect(stage.id)}
        onKeyDown={onKeyDown}
        className="group relative z-[2] flex min-h-[56px] w-full items-center gap-3 text-left md:min-h-0 md:flex-col md:gap-2 md:text-center"
      >
        <span
          aria-hidden
          className={classNames(
            "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border bg-background transition-[border-color,background-color,color,box-shadow,transform] duration-300 ease-out group-hover:-translate-y-0.5",
            reached
              ? nodeTone
              : "border-border text-muted-foreground group-hover:border-border-strong",
            selected && "bg-surface-2 ring-1",
            selected && (traffic ? "ring-accent" : "ring-ember"),
          )}
        >
          <TechIcon id={stage.tech} size={18} />
        </span>
        <span className="min-w-0 md:px-1">
          <span
            className={classNames(
              "block text-xs font-medium leading-tight transition-colors duration-300",
              reached || selected
                ? "text-foreground"
                : "text-muted-foreground group-hover:text-foreground",
            )}
          >
            {stage.label}
          </span>
          <span className="mt-0.5 block font-mono text-[10px] leading-tight text-muted-foreground md:hidden xl:block">
            {stage.tool}
          </span>
        </span>
      </button>
      {children}
    </li>
  );
}

/* ------------------------------------------------------------------ */

export interface DetailPanelProps {
  stage: PipelineStage;
  index: number;
  motionSafe: boolean;
}

/** What happens / why it matters for the selected stage. */
export function DetailPanel({ stage, index, motionSafe }: DetailPanelProps) {
  const traffic = stage.flow === "traffic";
  const tone: "accent" | "ember" = traffic ? "accent" : "ember";
  const phase = PIPELINE_PHASES[stage.phase];
  return (
    <section
      aria-live="polite"
      aria-label="Selected stage"
      className="rounded-lg border border-border bg-background p-5 sm:p-6"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={stage.id}
          className="grid gap-6 md:grid-cols-12 md:gap-8"
          initial={motionSafe ? { opacity: 0, y: 6 } : false}
          animate={{ opacity: 1, y: 0 }}
          exit={motionSafe ? { opacity: 0, y: -4 } : undefined}
          transition={{ duration: 0.25, ease: EASE_OUT }}
        >
          <div className="md:col-span-4">
            <p className="eyebrow flex items-center gap-2">
              <StatusDot tone={tone} size={6} />
              <span>
                {phase.label} · stage {pad(index + 1)}
              </span>
            </p>
            <h3 className="mt-3 text-display-sm text-foreground">
              {stage.label}
            </h3>
            <p className="mt-1 font-mono text-sm text-muted-foreground">
              {stage.tool}
            </p>
            <Badge tone={tone} className="mt-4">
              {traffic ? "Traffic" : "Delivery"}
            </Badge>
          </div>
          <div className="md:col-span-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="eyebrow">What happens</p>
                <p className="text-pretty mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {stage.what}
                </p>
              </div>
              <div>
                <p className="eyebrow">Why it matters</p>
                <p className="text-pretty mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {stage.why}
                </p>
              </div>
            </div>
            {stage.checks && stage.checks.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Checks">
                {stage.checks.map((check) => (
                  <Badge
                    key={check}
                    as="li"
                    plain
                    icon={<Check size={12} strokeWidth={2.5} />}
                  >
                    {check}
                  </Badge>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const LOOP: Transition = { duration: 6, ease: "linear", repeat: Infinity };

/** Decorative packet on the desktop track; it turns blue where traffic begins. */
export function Packet() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-[5%] right-[5%] top-5 z-[1] -mt-px hidden h-0.5 lg:block"
    >
      <motion.span
        className="absolute top-1/2 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-ember"
        initial={{ left: "0%" }}
        animate={{ left: "100%" }}
        transition={LOOP}
      >
        <motion.span
          className="absolute inset-0 rounded-full bg-accent"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1] }}
          transition={{ ...LOOP, times: [0, 0.88, 0.92, 1] }}
        />
      </motion.span>
    </span>
  );
}
