import { motion, type Variants } from "framer-motion";

import TechIcon from "@/components/ui/tech-icon";
import {
  ALSO_WORKED_WITH,
  STACK_VERB_LABELS,
  type StackCategory,
} from "@/data/stack";
import { TECH } from "@/data/tech";
import { EASE_OUT } from "@/lib/motion";

/* Category switch: 0.08s exit, then up to five modules rise in (~0.3s). */
const panelVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.15, ease: EASE_OUT, staggerChildren: 0.03 },
  },
  exit: { opacity: 0, transition: { duration: 0.08 } },
};

const moduleVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_OUT } },
};

export interface StackModulesProps {
  category: StackCategory;
  /** Reduced motion: render static markup, no enter / exit animation. */
  reduced: boolean;
  /** Keyboard focus on the tabpanel colorizes every module (data-active). */
  focused: boolean;
}

/**
 * Tabpanel body for one stack category: eyebrow, description and the
 * staggered grid of "modules". Mount it inside an `AnimatePresence`
 * keyed by category id.
 */
export function StackModules({
  category,
  reduced,
  focused,
}: StackModulesProps) {
  return (
    <motion.div
      variants={reduced ? undefined : panelVariants}
      initial={reduced ? false : "hidden"}
      animate={reduced ? undefined : "visible"}
      exit={reduced ? undefined : "exit"}
    >
      <p className="eyebrow">
        {STACK_VERB_LABELS[category.verb]} · {category.label}
      </p>
      <p className="text-pretty mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
        {category.description}
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {category.techs.map((id) => {
          const tech = TECH[id];
          return (
            <motion.li
              key={id}
              variants={reduced ? undefined : moduleVariants}
              data-active={focused ? "true" : undefined}
              className="group flex items-start gap-3 rounded-md border border-border bg-background/60 px-4 py-3 transition-colors hover:border-border-strong data-[active=true]:border-border-strong"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border bg-surface-2">
                <TechIcon id={id} size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-foreground">
                  {tech.name}
                </span>
                {tech.blurb && (
                  <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                    {tech.blurb}
                  </span>
                )}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </motion.div>
  );
}

/** Secondary technologies from past projects, as a wrapped row of chips. */
export function AlsoWorkedWith({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p className="eyebrow">Also worked with</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {ALSO_WORKED_WITH.map((id) => (
          <li
            key={id}
            className="group inline-flex items-center gap-1.5 rounded-sm border border-border px-2 py-1 text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            <TechIcon id={id} size={14} />
            {TECH[id].name}
          </li>
        ))}
      </ul>
    </div>
  );
}
