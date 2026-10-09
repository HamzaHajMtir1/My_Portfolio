import { type ReactNode } from "react";

import { Check } from "lucide-react";

import { classNames } from "@/utility/classNames";

export interface CaseStudySectionProps {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Rendered at the right of the label row (e.g. a legend). */
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** One labelled block of the case-study dialog. */
export function CaseStudySection({
  id,
  label,
  icon,
  aside,
  children,
  className,
}: CaseStudySectionProps) {
  const labelId = `${id}-label`;
  return (
    <section id={id} aria-labelledby={labelId} className={className}>
      <div className="flex items-center justify-between gap-4">
        <h3 id={labelId} className="eyebrow flex items-center gap-2">
          {icon && (
            <span aria-hidden className="inline-flex shrink-0">
              {icon}
            </span>
          )}
          {label}
        </h3>
        {aside}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export type ListMarker = "check" | "ember" | "neutral";

export interface CaseStudyListProps {
  items: string[];
  marker?: ListMarker;
}

/** Bullet list: check marks for features, ember dots for delivery items. */
export function CaseStudyList({
  items,
  marker = "neutral",
}: CaseStudyListProps) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90 sm:text-base"
        >
          {marker === "check" ? (
            <Check
              size={16}
              aria-hidden
              className="mt-1 shrink-0 text-muted-foreground"
            />
          ) : (
            <span
              aria-hidden
              className={classNames(
                "mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full",
                marker === "ember" ? "bg-ember" : "bg-border-strong",
              )}
            />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
