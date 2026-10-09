import { classNames } from "@/utility/classNames";

export type StatusTone = "success" | "accent" | "ember" | "warning" | "neutral";

const toneClass: Record<StatusTone, string> = {
  success: "bg-success",
  accent: "bg-accent",
  ember: "bg-ember",
  warning: "bg-warning",
  neutral: "bg-subtle",
};

export interface StatusDotProps {
  tone?: StatusTone;
  pulse?: boolean;
  className?: string;
  /** Diameter in px. */
  size?: number;
  label?: string;
}

/** Small status indicator with an optional expanding ring. Decorative by default. */
export default function StatusDot({
  tone = "success",
  pulse = false,
  className,
  size = 8,
  label,
}: StatusDotProps) {
  return (
    <span
      className={classNames("relative inline-flex shrink-0", className)}
      style={{ width: size, height: size }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {pulse && (
        <span
          className={classNames(
            "absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping-ring",
            toneClass[tone],
          )}
        />
      )}
      <span
        className={classNames(
          "relative inline-flex h-full w-full rounded-full",
          toneClass[tone],
        )}
      />
    </span>
  );
}
