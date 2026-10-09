import { type ReactNode, type RefObject } from "react";

import { motion, useScroll } from "framer-motion";

import { RevealItem } from "@/components/ui/reveal";
import { useMotionSafe } from "@/lib/motion";
import { classNames } from "@/utility/classNames";

/**
 * Shared geometry for the two-column timelines (experience, positions).
 * On md+ the label column is 160px with a 32px gap, so the spine sits in the
 * middle of the gap at 176px. Below md the list is a single column indented
 * by 32px and the spine runs 4px from the left edge.
 */
const ROW = "relative grid pl-8 md:grid-cols-[160px_1fr] md:gap-x-8 md:pl-0";
const SPINE_POSITION = "left-1 md:left-[176px]";
const DOT_POSITION = "-left-7 md:-left-4";

export interface TimelineSpineProps {
  /** Wrapper around the list; the fill tracks its scroll progress. */
  target: RefObject<HTMLElement>;
  className?: string;
}

/**
 * Vertical rule behind a timeline: a 1px neutral line plus a blue fill that
 * grows as the list scrolls through the viewport (traffic color = the path
 * travelled so far). Static under reduced motion.
 */
export default function TimelineSpine({
  target,
  className,
}: TimelineSpineProps) {
  const motionSafe = useMotionSafe();
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start 0.8", "end 0.65"],
    layoutEffect: false,
  });

  return (
    <div
      aria-hidden
      className={classNames(
        "mask-fade-b pointer-events-none absolute inset-y-0 w-px -translate-x-1/2",
        SPINE_POSITION,
        className,
      )}
    >
      <div className="absolute inset-0 bg-border" />
      {motionSafe && (
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute inset-0 origin-top bg-accent"
        />
      )}
    </div>
  );
}

export interface TimelineRowProps {
  /** Group label shown above the date when the group changes. */
  label?: string;
  date: string;
  /** Fills the dot with the accent color (ongoing items). */
  current?: boolean;
  children: ReactNode;
  className?: string;
}

/**
 * One timeline entry: date (and optional group label) in the left column,
 * content on the right, with the marker dot centred on the spine. Below md
 * everything stacks in one column with the date above the content.
 */
export function TimelineRow({
  label,
  date,
  current = false,
  children,
  className,
}: TimelineRowProps) {
  return (
    <RevealItem as="li" className={classNames(ROW, className)}>
      {label && <p className="eyebrow mb-3 md:col-start-1">{label}</p>}
      <p className="font-mono text-xs text-muted-foreground md:col-start-1 md:pt-1">
        {date}
      </p>
      <div
        className={classNames(
          "relative mt-1.5 md:col-start-2 md:mt-0",
          label && "md:row-start-2",
        )}
      >
        <span
          aria-hidden
          className={classNames(
            "absolute top-2 h-2 w-2 -translate-x-1/2 rounded-full border",
            DOT_POSITION,
            current
              ? "border-accent bg-accent"
              : "border-border-strong bg-background",
          )}
        />
        {children}
      </div>
    </RevealItem>
  );
}
