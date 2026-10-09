import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

import HeroHeadline, {
  CapabilityStrip,
} from "@/components/sections/hero-headline";
import HeroPathStrip from "@/components/sections/hero-path-strip";
import HeroTopologyPanel from "@/components/sections/hero-topology-panel";
import Button from "@/components/ui/button";
import Magnetic from "@/components/ui/magnetic";
import Reveal from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import StatusDot from "@/components/ui/status-dot";
import { CV_FILENAME, CV_HREF } from "@/data/navigation";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { useMotionSafe } from "@/lib/motion";

/** "Full Stack Developer | Cloud Engineering Student" → middle-dot separated. */
const ROLE = siteMetadata.tagline
  .split("|")
  .map((part) => part.trim())
  .join(" · ");

const LEAD =
  "I build modern web and mobile applications and the cloud-native infrastructure that runs them: containers, Kubernetes, Terraform and CI/CD pipelines on Azure, with security built into delivery.";

/**
 * Quiet scroll hint for large screens: a 32px track with a short accent
 * segment travelling downward. Decorative, motion-safe only.
 */
function HeroScrollCue() {
  const motionSafe = useMotionSafe();
  if (!motionSafe) return null;
  return (
    <div
      aria-hidden
      className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
        Scroll
      </span>
      <span className="relative block h-8 w-px overflow-hidden bg-border-strong">
        <motion.span
          className="absolute left-0 top-0 block h-1/2 w-full bg-accent"
          animate={{ y: ["-100%", "200%"] }}
          transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity }}
        />
      </span>
    </div>
  );
}

/**
 * Home hero: identity, headline, CTAs and the interactive cloud topology.
 * Section is `bare`, so the vertical rhythm lives here. The blueprint grid is
 * positioned against the section (Section is `relative`) so it covers the
 * full hero width, not just the container.
 */
export default function Hero() {
  return (
    <Section id="home" bare>
      <div aria-hidden className="bg-blueprint absolute inset-0 -z-10" />

      <div className="flex min-h-[calc(100svh-var(--nav-height))] flex-col justify-center pb-16 pt-[calc(var(--nav-height)+2rem)] lg:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 xl:gap-14">
          {/* Copy. min-w-0: the scrollable path strip below must not widen the column. */}
          <div className="min-w-0 lg:col-span-5">
            <Reveal
              as="p"
              immediate
              fade={false}
              y={12}
              className="eyebrow flex items-center gap-2.5"
            >
              <StatusDot tone="accent" />
              <span>{ROLE}</span>
            </Reveal>

            <HeroHeadline />

            <Reveal
              as="p"
              immediate
              fade={false}
              delay={0.2}
              className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {LEAD}
            </Reveal>

            <Reveal
              immediate
              fade={false}
              delay={0.3}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Magnetic>
                <Button
                  variant="primary"
                  size="lg"
                  href="/#projects"
                  trailingIcon={<ArrowRight size={18} strokeWidth={2.25} />}
                >
                  View my work
                </Button>
              </Magnetic>
              <Button
                variant="secondary"
                size="lg"
                href={CV_HREF}
                download={CV_FILENAME}
                icon={<Download size={18} strokeWidth={2} />}
              >
                Download CV
              </Button>
              <Button variant="ghost" size="lg" href="/#contact">
                Let’s connect
              </Button>
            </Reveal>

            <Reveal immediate fade={false} delay={0.4}>
              <CapabilityStrip className="mt-10" />
            </Reveal>
          </div>

          {/* Topology: full graph from lg, chip paths below */}
          <HeroTopologyPanel className="hidden min-w-0 lg:col-span-7 lg:block" />
          <HeroPathStrip className="min-w-0 lg:hidden" />
        </div>
      </div>

      <HeroScrollCue />
    </Section>
  );
}
