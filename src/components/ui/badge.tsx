import { type ReactNode } from "react";

import { classNames } from "@/utility/classNames";

export type BadgeTone =
  | "neutral"
  | "accent"
  | "ember"
  | "cyan"
  | "violet"
  | "success"
  | "warning";

const tones: Record<BadgeTone, string> = {
  neutral: "border-border bg-surface-2 text-muted-foreground",
  accent: "border-accent/30 bg-accent/10 text-accent",
  ember: "border-ember/30 bg-ember/10 text-ember",
  cyan: "border-signal-cyan/30 bg-signal-cyan/10 text-signal-cyan",
  violet: "border-signal-violet/30 bg-signal-violet/10 text-signal-violet",
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/30 bg-warning/10 text-warning",
};

export interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  icon?: ReactNode;
  className?: string;
  /** Sentence case instead of mono uppercase. */
  plain?: boolean;
  as?: "span" | "li";
}

/** Compact technical label used for stacks, statuses and categories. */
export default function Badge({
  children,
  tone = "neutral",
  icon,
  className,
  plain = false,
  as: Tag = "span",
}: BadgeProps) {
  return (
    <Tag
      className={classNames(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-[3px] leading-none",
        plain
          ? "text-xs font-medium"
          : "font-mono text-[11px] font-medium uppercase tracking-[0.12em]",
        tones[tone],
        className,
      )}
    >
      {icon && (
        <span aria-hidden className="inline-flex h-3.5 w-3.5 shrink-0">
          {icon}
        </span>
      )}
      {children}
    </Tag>
  );
}
