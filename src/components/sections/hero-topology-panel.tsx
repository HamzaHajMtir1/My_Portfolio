import { motion, useScroll, useTransform } from "framer-motion";

import ArchitectureGraph from "@/components/diagrams/architecture-graph";
import Reveal from "@/components/ui/reveal";
import { HERO_TOPOLOGY } from "@/data/hero-topology";
import { useMotionSafe } from "@/lib/motion";
import { classNames } from "@/utility/classNames";

const LEGEND: readonly { label: string; dot: string }[] = [
  { label: "Traffic", dot: "bg-accent" },
  { label: "Delivery", dot: "bg-ember" },
];

export interface HeroTopologyPanelProps {
  className?: string;
}

/**
 * Framed interactive topology for large screens. The panel drifts up and
 * fades slightly as the page scrolls (motion-safe only); the graph itself
 * handles hover / focus highlighting, tooltips and packets.
 */
export default function HeroTopologyPanel({
  className,
}: HeroTopologyPanelProps) {
  const motionSafe = useMotionSafe();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -40]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0.35]);

  return (
    <Reveal immediate delay={0.15} className={className}>
      <motion.div
        style={motionSafe ? { y, opacity } : undefined}
        className="rounded-lg border border-border bg-surface/40 p-4 xl:p-6"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="eyebrow">Topology · hover a node</p>
          <ul
            aria-label="Legend"
            className="flex items-center gap-4 font-mono text-[10px] text-muted-foreground"
          >
            {LEGEND.map((item) => (
              <li key={item.label} className="flex items-center gap-1.5">
                <span
                  aria-hidden
                  className={classNames("h-1.5 w-1.5 rounded-full", item.dot)}
                />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
        <ArchitectureGraph graph={HERO_TOPOLOGY} scale="md" />
      </motion.div>
    </Reveal>
  );
}
