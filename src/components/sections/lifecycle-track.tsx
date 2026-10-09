import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type KeyboardEventHandler,
} from "react";
import Link from "next/link";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import type { Flow } from "@/components/diagrams/types";
import TechIcon from "@/components/ui/tech-icon";
import { LIFECYCLE, type LifecycleStage } from "@/data/lifecycle";
import { getProject, type Project } from "@/data/projects";
import { TECH } from "@/data/tech";
import { EASE_OUT, useMotionSafe } from "@/lib/motion";
import { classNames } from "@/utility/classNames";

const AUTO_ADVANCE_MS = 4000;
const HOVER_DELAY_MS = 120;
const COUNT = LIFECYCLE.length;
/** Inset so the track line runs from the first node to the last one. */
const TRACK_INSET = `${50 / COUNT}%`;

const TONE: Record<Flow, { bg: string; ring: string; top: string }> = {
  traffic: { bg: "bg-accent", ring: "ring-accent/30", top: "border-t-accent" },
  delivery: { bg: "bg-ember", ring: "ring-ember/30", top: "border-t-ember" },
  neutral: {
    bg: "bg-border-strong",
    ring: "ring-border-strong/30",
    top: "border-t-border-strong",
  },
};

interface StageTabProps {
  stage: LifecycleStage;
  id: string;
  panelId: string;
  selected: boolean;
  tabRef: (el: HTMLButtonElement | null) => void; // eslint-disable-line no-unused-vars
  onSelect: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onKeyDown: KeyboardEventHandler<HTMLButtonElement>;
}

/** One column of the track: node dot on the line, label below. */
function StageTab({
  stage,
  id,
  panelId,
  selected,
  tabRef,
  onSelect,
  onHoverStart,
  onHoverEnd,
  onKeyDown,
}: StageTabProps) {
  const tone = TONE[stage.tone];
  return (
    <button
      ref={tabRef}
      type="button"
      role="tab"
      id={id}
      aria-selected={selected}
      aria-controls={panelId}
      tabIndex={selected ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => e.pointerType === "mouse" && onHoverStart()}
      onPointerLeave={onHoverEnd}
      className={classNames(
        "relative flex min-w-[7rem] snap-start flex-col items-center gap-2.5 px-2 pb-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 md:min-w-0 md:flex-1",
        selected
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      <span aria-hidden className="flex h-5 w-5 items-center justify-center">
        <span
          className={classNames(
            "block h-2.5 w-2.5 rounded-full transition-[background-color,transform,box-shadow] duration-300 ease-out",
            selected
              ? classNames(tone.bg, "scale-125 ring-[6px]", tone.ring)
              : "bg-border-strong",
          )}
        />
      </span>
      <span>{stage.label}</span>
    </button>
  );
}

function StageBody({ stage, index }: { stage: LifecycleStage; index: number }) {
  const projects = (stage.projects ?? [])
    .map(getProject)
    .filter((p): p is Project => Boolean(p));
  return (
    <>
      <p className="eyebrow">
        0{index + 1} / {stage.label}
      </p>
      <h3 className="mt-3 text-display-sm text-foreground">{stage.headline}</h3>
      <p className="mt-3 max-w-prose text-base leading-relaxed text-muted-foreground">
        {stage.description}
      </p>
      <p className="eyebrow mt-6">Technologies</p>
      <ul aria-label="Technologies" className="mt-2.5 flex flex-wrap gap-2">
        {stage.techs.map((techId) => (
          <li
            key={techId}
            title={TECH[techId].blurb}
            className="group inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-2 px-2.5 py-1.5 text-xs text-foreground"
          >
            <TechIcon id={techId} size={16} />
            {TECH[techId].name}
          </li>
        ))}
      </ul>
      {projects.length > 0 && (
        <>
          <p className="eyebrow mt-5">Seen in</p>
          <ul aria-label="Seen in" className="mt-0.5 flex flex-wrap gap-x-5">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/projects#${p.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-accent"
                >
                  {p.name}
                  <ArrowUpRight size={12} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

/**
 * Learn → Build → Deploy → Automate → Secure → Scale as an accessible tablist
 * laid over a track line. Auto-advances while in view until the user
 * interacts; the fill and the panel's top rule take the stage's tone.
 */
export default function LifecycleTrack() {
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverTimer = useRef<number>();
  const inView = useInView(rootRef, { amount: 0.35 });
  const motionSafe = useMotionSafe();

  const [selected, setSelected] = useState(0);
  const [interacted, setInteracted] = useState(false);

  const stage = LIFECYCLE[selected];
  const tone = TONE[stage.tone];
  const panelId = `${uid}-panel`;
  const tabId = (s: LifecycleStage) => `${uid}-tab-${s.id}`;

  const clearHover = useCallback(() => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = undefined;
  }, []);
  useEffect(() => clearHover, [clearHover]);

  const choose = (i: number) => {
    setInteracted(true);
    clearHover();
    setSelected(i);
  };
  const hoverStart = (i: number) => {
    setInteracted(true);
    clearHover();
    const select = () => setSelected(i);
    hoverTimer.current = window.setTimeout(select, HOVER_DELAY_MS);
  };

  // Enter / Space select through the tabs' native click; arrows move + select.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const jump = new Map([
      ["ArrowRight", (selected + 1) % COUNT],
      ["ArrowLeft", (selected - 1 + COUNT) % COUNT],
      ["Home", 0],
      ["End", COUNT - 1],
    ]);
    const next = jump.get(e.key);
    if (next === undefined) return;
    e.preventDefault();
    choose(next);
    tabRefs.current[next]?.focus();
  };

  useEffect(() => {
    if (!inView || !motionSafe || interacted) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setSelected((i) => (i + 1) % COUNT);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [inView, motionSafe, interacted]);

  const markInteracted = () => setInteracted(true);

  return (
    <div ref={rootRef} onFocusCapture={markInteracted}>
      {/* Below md the strip scrolls; the negative margins + padding keep the
          node ring and focus outline from being clipped by the overflow. */}
      <div className="scrollbar-thin -mx-5 -my-2 snap-x snap-mandatory scroll-pl-5 overflow-x-auto px-5 py-2 sm:mx-0 sm:scroll-pl-0 sm:px-0 md:my-0 md:overflow-visible md:py-0">
        <div
          role="tablist"
          aria-label="Engineering lifecycle"
          className="relative flex w-max min-w-full md:w-full"
        >
          <div
            aria-hidden
            className="absolute top-[9.5px] h-px bg-border"
            style={{ left: TRACK_INSET, right: TRACK_INSET }}
          >
            <motion.div
              className={classNames(
                "absolute inset-0 origin-left transition-colors duration-300",
                tone.bg,
              )}
              initial={false}
              animate={{ scaleX: COUNT > 1 ? selected / (COUNT - 1) : 1 }}
              transition={
                motionSafe ? { duration: 0.5, ease: EASE_OUT } : { duration: 0 }
              }
            />
          </div>
          {LIFECYCLE.map((s, i) => (
            <StageTab
              key={s.id}
              stage={s}
              id={tabId(s)}
              panelId={panelId}
              selected={i === selected}
              tabRef={(el) => {
                tabRefs.current[i] = el;
              }}
              onSelect={() => choose(i)}
              onHoverStart={() => hoverStart(i)}
              onHoverEnd={clearHover}
              onKeyDown={onKeyDown}
            />
          ))}
        </div>
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(stage)}
        tabIndex={stage.projects?.length ? undefined : 0}
        onPointerEnter={(e) => e.pointerType === "mouse" && markInteracted()}
        className={classNames(
          "mt-8 rounded-lg border border-t-2 border-border bg-surface p-6 transition-colors duration-300 sm:p-8",
          tone.top,
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stage.id}
            initial={motionSafe ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={motionSafe ? { opacity: 0, y: -6 } : undefined}
            transition={{ duration: motionSafe ? 0.25 : 0, ease: EASE_OUT }}
          >
            <StageBody stage={stage} index={selected} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
