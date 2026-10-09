import TechIcon from "@/components/ui/tech-icon";
import { TECH, type TechId } from "@/data/tech";
import { classNames } from "@/utility/classNames";

export interface TechChipsProps {
  ids: TechId[];
  className?: string;
  /** Icon size in px. */
  size?: number;
  label?: string;
}

/**
 * Compact technology chips: desaturated logo that regains its brand color on
 * hover (the chip is the `group`), name in sentence case.
 */
export default function TechChips({
  ids,
  className,
  size = 14,
  label = "Technologies",
}: TechChipsProps) {
  if (ids.length === 0) return null;
  return (
    <ul
      aria-label={label}
      className={classNames("flex flex-wrap gap-1.5", className)}
    >
      {ids.map((id) => (
        <li
          key={id}
          className="group inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-2 px-2 py-1 text-xs font-medium text-foreground transition-colors duration-200 hover:border-border-strong"
        >
          <TechIcon id={id} size={size} />
          {TECH[id].name}
        </li>
      ))}
    </ul>
  );
}
