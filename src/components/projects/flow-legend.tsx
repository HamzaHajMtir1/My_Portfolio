import StatusDot from "@/components/ui/status-dot";
import { classNames } from "@/utility/classNames";

export interface FlowLegendProps {
  className?: string;
}

/** The one diagram rule, restated next to every diagram: blue = traffic, ember = delivery. */
export default function FlowLegend({ className }: FlowLegendProps) {
  return (
    <ul
      aria-label="Diagram legend"
      className={classNames(
        "flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground",
        className,
      )}
    >
      <li className="flex items-center gap-1.5">
        <StatusDot tone="accent" size={6} />
        Traffic
      </li>
      <li className="flex items-center gap-1.5">
        <StatusDot tone="ember" size={6} />
        Delivery
      </li>
    </ul>
  );
}
