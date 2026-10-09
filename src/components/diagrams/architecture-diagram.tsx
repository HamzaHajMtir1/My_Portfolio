import ArchitectureFlow from "@/components/diagrams/architecture-flow";
import ArchitectureGraph, {
  type ArchitectureGraphProps,
} from "@/components/diagrams/architecture-graph";
import { classNames } from "@/utility/classNames";

export interface ArchitectureDiagramProps extends ArchitectureGraphProps {
  /** Tailwind breakpoint at which the SVG graph replaces the vertical flow. */
  breakpoint?: "sm" | "md" | "lg";
  flowClassName?: string;
}

const show: Record<
  NonNullable<ArchitectureDiagramProps["breakpoint"]>,
  [string, string]
> = {
  sm: ["hidden sm:block", "sm:hidden"],
  md: ["hidden md:block", "md:hidden"],
  lg: ["hidden lg:block", "lg:hidden"],
};

/**
 * Responsive wrapper: SVG graph on wider screens, vertical flow on small ones.
 * Both are rendered and toggled with CSS so the markup is stable across SSR
 * and hydration.
 */
export default function ArchitectureDiagram({
  breakpoint = "md",
  className,
  flowClassName,
  ...graphProps
}: ArchitectureDiagramProps) {
  const [graphCls, flowCls] = show[breakpoint];
  return (
    <>
      <ArchitectureGraph
        {...graphProps}
        className={classNames(graphCls, className)}
      />
      <ArchitectureFlow
        graph={graphProps.graph}
        className={classNames(flowCls, flowClassName)}
      />
    </>
  );
}
