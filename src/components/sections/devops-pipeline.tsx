import { useRef, useState, type KeyboardEvent } from "react";

import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";

import {
  DetailPanel,
  LAST,
  Packet,
  PHASES,
  STAGES,
  StageButton,
} from "@/components/sections/devops-pipeline-parts";
import Reveal from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import TechIcon from "@/components/ui/tech-icon";
import { PIPELINE, PIPELINE_LEGEND } from "@/data/pipeline";
import { TECH } from "@/data/tech";
import { EASE_OUT, useMotionSafe } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media-query";
import { classNames } from "@/utility/classNames";

const DEFAULT_STAGE = "ci";

/**
 * Cloud & DevOps section: the delivery pipeline as a scroll-driven track.
 * Ember fills the track as it scrolls into view and turns blue at the last
 * stage, where the application starts serving traffic.
 */
export default function DevOpsPipeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const motionSafe = useMotionSafe();
  const inView = useInView(trackRef, { margin: "80px 0px 80px 0px" });
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const [reached, setReached] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setReached(Math.round(v * STAGES)),
  );

  const [selectedId, setSelectedId] = useState(DEFAULT_STAGE);
  const selectedIndex = Math.max(
    0,
    PIPELINE.findIndex((s) => s.id === selectedId),
  );
  const selected = PIPELINE[selectedIndex];
  const reachedCount = motionSafe ? reached : STAGES;
  const showPacket = motionSafe && inView && isDesktop;

  // Roving tabindex: arrows move the selection and focus between stages.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    let next: number;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = (selectedIndex + 1) % STAGES;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next = (selectedIndex - 1 + STAGES) % STAGES;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = LAST;
    } else {
      return;
    }
    e.preventDefault();
    const id = PIPELINE[next].id;
    setSelectedId(id);
    e.currentTarget
      .closest("[data-track]")
      ?.querySelector<HTMLButtonElement>(`[data-stage="${id}"]`)
      ?.focus();
  };

  return (
    <Section
      id="devops"
      index="03"
      eyebrow="Cloud & DevOps"
      title="From commit to cluster."
      lead="Every change walks the same path: integrated, verified, packaged and shipped. Orange is the pipeline; it turns blue the moment the application starts serving traffic."
      wide
    >
      <div
        ref={trackRef}
        className="md:rounded-lg md:border md:border-border md:bg-surface md:p-6 xl:p-8"
      >
        {/* Desktop: phase labels spanning their stages. */}
        <div className="hidden lg:grid lg:grid-cols-10">
          {PHASES.map((p) => (
            <div
              key={p.id}
              style={{ gridColumn: `span ${p.span} / span ${p.span}` }}
              className="mr-4 border-t border-border pt-3 last:mr-0"
            >
              <p
                className={classNames(
                  "eyebrow transition-colors duration-300",
                  p.start < reachedCount && "text-foreground",
                )}
              >
                {p.label}
              </p>
              <p className="mt-1 hidden text-[11px] text-subtle xl:block">
                {p.description}
              </p>
            </div>
          ))}
        </div>

        <div className="relative lg:mt-6">
          <ol
            data-track
            aria-label="Pipeline stages"
            className="grid grid-cols-1 md:grid-cols-5 md:gap-y-8 lg:grid-cols-10 lg:gap-y-0"
          >
            {PIPELINE.map((stage, i) => (
              <StageButton
                key={stage.id}
                stage={stage}
                index={i}
                fill={fill}
                motionSafe={motionSafe}
                reached={i < reachedCount}
                selected={i === selectedIndex}
                onSelect={setSelectedId}
                onKeyDown={onKeyDown}
              >
                {/* Mobile: the detail panel opens right under the selected row. */}
                {i === selectedIndex && (
                  <motion.div
                    className="mb-4 ml-8 mt-1 md:hidden"
                    initial={motionSafe ? { opacity: 0, y: -4 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                  >
                    <DetailPanel
                      stage={stage}
                      index={i}
                      motionSafe={motionSafe}
                    />
                  </motion.div>
                )}
              </StageButton>
            ))}
          </ol>
          {showPacket && <Packet />}
        </div>
      </div>

      <Reveal className="mt-6 hidden md:block" delay={0.1}>
        <DetailPanel
          stage={selected}
          index={selectedIndex}
          motionSafe={motionSafe}
        />
      </Reveal>

      <Reveal className="mt-8" delay={0.15}>
        <p className="eyebrow">Tool → responsibility</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {PIPELINE_LEGEND.map(({ tech, role }) => (
            <li
              key={tech}
              className="group inline-flex items-center gap-2 rounded-sm border border-border px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors duration-300 hover:border-border-strong hover:text-foreground"
            >
              <TechIcon id={tech} size={14} />
              <span>
                {TECH[tech].name} → {role}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-prose text-[11px] leading-relaxed text-subtle">
          Stages are capabilities I design around, not a claim about one
          specific project; see Projects for what each project actually used.
        </p>
      </Reveal>
    </Section>
  );
}
