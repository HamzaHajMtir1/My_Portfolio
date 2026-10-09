import { type ReactNode } from "react";

import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import { classNames } from "@/utility/classNames";

export interface SectionProps {
  /** Anchor id, also used by the navbar and section spine (`data-section`). */
  id: string;
  /** Two-digit index shown in the eyebrow, e.g. "02". */
  index?: string;
  /** Mono label, e.g. "Stack". */
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
  align?: "left" | "center";
  /** Use the wider container (diagrams, galleries). */
  wide?: boolean;
  /** Skip the standard vertical rhythm (hero, contact). */
  bare?: boolean;
  /** Optional element rendered to the right of the header on large screens. */
  aside?: ReactNode;
}

/**
 * Standard section shell: anchor, semantic heading, eyebrow + title + lead,
 * consistent vertical rhythm. Every story section on the home page uses it.
 */
export default function Section({
  id,
  index,
  eyebrow,
  title,
  lead,
  children,
  className,
  headerClassName,
  align = "left",
  wide = false,
  bare = false,
  aside,
}: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      data-section={id}
      aria-labelledby={title ? titleId : undefined}
      className={classNames(
        "relative scroll-mt-24",
        // Skip layout and paint for sections far below the fold.
        !bare &&
          "[contain-intrinsic-size:auto_1200px] [content-visibility:auto]",
        !bare && "py-20 sm:py-24 lg:py-32",
        className,
      )}
    >
      <Container wide={wide}>
        {(eyebrow || title) && (
          <Reveal
            className={classNames(
              "mb-12 lg:mb-16",
              align === "center" ? "mx-auto text-center" : "",
              aside
                ? "flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
                : "",
              headerClassName,
            )}
          >
            <div
              className={classNames(
                "max-w-2xl",
                align === "center" && "mx-auto",
              )}
            >
              {eyebrow && (
                <p
                  className={classNames(
                    "eyebrow flex items-center gap-3",
                    align === "center" && "justify-center",
                  )}
                >
                  {index && <span className="text-accent">{index}</span>}
                  {index && (
                    <span aria-hidden className="h-px w-6 bg-border-strong" />
                  )}
                  <span>{eyebrow}</span>
                </p>
              )}
              {title && (
                <h2
                  id={titleId}
                  className="text-balance mt-4 text-display-lg text-foreground"
                >
                  {title}
                </h2>
              )}
              {lead && (
                <p className="text-pretty mt-5 max-w-prose text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {lead}
                </p>
              )}
            </div>
            {aside && <div className="shrink-0">{aside}</div>}
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}
