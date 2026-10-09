import { Fragment } from "react";

import { ArrowRight } from "lucide-react";

import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { classNames } from "@/utility/classNames";

/** Headline copy, one array per visual line. Only `ACCENT_WORD` gets color. */
const LINES: readonly (readonly string[])[] = [
  ["Building", "digital", "products."],
  ["Engineering", "the", "cloud", "behind", "them."],
];

const ACCENT_WORD = "cloud";

/**
 * Hero h1. Each word is an inline-block RevealItem so the headline rises in
 * with a short stagger on load; under reduced motion the same markup renders
 * static (RevealGroup / RevealItem handle that).
 *
 * Size note: `text-display-xl` tops out at 84px, which does not fit a 5/12
 * column ("Engineering" alone is wider than the column). From `lg` the hero
 * uses a slightly smaller clamp that stays above `text-display-lg` so the
 * hierarchy holds, and the h1 box may bleed a little into the grid gutter so
 * `text-balance` has room to keep two words per line.
 */
export default function HeroHeadline() {
  return (
    <RevealGroup immediate stagger={0.045}>
      <h1 className="text-balance mt-5 text-display-xl text-foreground lg:-mr-6 lg:text-[length:clamp(2.75rem,4.8vw,4.25rem)] xl:-mr-10">
        {LINES.map((words, lineIndex) => (
          <span key={lineIndex} className="block">
            {words.map((word, wordIndex) => (
              <Fragment key={word}>
                <RevealItem
                  as="span"
                  y={18}
                  fade={false}
                  className={classNames(
                    "inline-block",
                    word === ACCENT_WORD && "text-accent",
                  )}
                >
                  {word}
                </RevealItem>
                {wordIndex < words.length - 1 && " "}
              </Fragment>
            ))}
          </span>
        ))}
      </h1>
    </RevealGroup>
  );
}

type CapabilityTone = "accent" | "ember";

/** Blue = traffic / runtime (build, scale); ember = delivery (deploy, secure, automate). */
const CAPABILITIES: readonly { label: string; tone: CapabilityTone }[] = [
  { label: "Build", tone: "accent" },
  { label: "Deploy", tone: "ember" },
  { label: "Secure", tone: "ember" },
  { label: "Automate", tone: "ember" },
  { label: "Scale", tone: "accent" },
];

const toneText: Record<CapabilityTone, string> = {
  accent: "text-accent",
  ember: "text-ember",
};

export interface CapabilityStripProps {
  className?: string;
}

/**
 * One-line mono strip: BUILD → DEPLOY → SECURE → AUTOMATE → SCALE.
 * Screen readers get the plain sentence; the colored words and arrows are
 * presentational.
 */
export function CapabilityStrip({ className }: CapabilityStripProps) {
  return (
    <p
      className={classNames(
        "font-mono text-[11px] font-medium uppercase tracking-[0.18em]",
        className,
      )}
    >
      <span className="sr-only">Build, deploy, secure, automate, scale</span>
      <span aria-hidden className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {CAPABILITIES.map((item, index) => (
          <Fragment key={item.label}>
            <span className={toneText[item.tone]}>{item.label}</span>
            {index < CAPABILITIES.length - 1 && (
              <ArrowRight
                size={12}
                strokeWidth={2}
                aria-hidden
                className="shrink-0 text-subtle"
              />
            )}
          </Fragment>
        ))}
      </span>
    </p>
  );
}
