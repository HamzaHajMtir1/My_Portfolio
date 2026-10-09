import type { Graph, GraphGroup, GraphNode } from "@/components/diagrams/types";

type StepSpec = Omit<GraphNode, "x" | "y">;

export interface ChainSpec {
  /** Runtime path, left to right. */
  steps: StepSpec[];
  /**
   * Optional delivery lane drawn above the runtime path. Each node connects
   * to `to` (a step id or the group id) with an orange edge.
   */
  delivery?: (StepSpec & { to: string; edgeLabel?: string })[];
  /** Optional boundary around a contiguous range of steps (inclusive indices). */
  group?: Omit<GraphGroup, "x" | "y" | "w" | "h"> & {
    from: number;
    to: number;
  };
  description?: string;
  /** Horizontal distance between step centers. */
  gap?: number;
}

const NODE_W = 128;
const NODE_H = 46;

/**
 * Builds a compact left-to-right architecture graph so every project
 * preview shares the same geometry.
 */
export function chainGraph(spec: ChainSpec): Graph {
  const gap = spec.gap ?? 172;
  const hasDelivery = !!spec.delivery?.length;
  const deliveryY = 46;
  const runtimeY = hasDelivery ? 176 : 66;
  const padX = 82;

  const nodes: GraphNode[] = spec.steps.map((s, i) => ({
    ...s,
    x: padX + i * gap,
    y: runtimeY,
    tone: s.tone ?? "traffic",
  }));

  const edges: Graph["edges"] = [];
  for (let i = 0; i < nodes.length - 1; i++) {
    edges.push({
      from: nodes[i].id,
      to: nodes[i + 1].id,
      flow: "traffic",
      packets: i === 0 ? 2 : 1,
    });
  }

  let groups: GraphGroup[] | undefined;
  if (spec.group) {
    const { from, to, ...g } = spec.group;
    const first = nodes[from];
    const last = nodes[to];
    const left = first.x - (first.w ?? NODE_W) / 2 - 18;
    const right = last.x + (last.w ?? NODE_W) / 2 + 18;
    const top = runtimeY - NODE_H / 2 - 32;
    groups = [
      {
        ...g,
        x: left,
        y: top,
        w: right - left,
        h: NODE_H + 32 + 18,
      },
    ];
  }

  if (spec.delivery?.length) {
    spec.delivery.forEach((d, i) => {
      const { to, edgeLabel, ...node } = d;
      // Sit above the target when it is a step; otherwise spread from the left.
      const target = nodes.find((n) => n.id === to);
      const x = target ? target.x : padX + (i + 1) * gap;
      nodes.push({
        ...node,
        x,
        y: deliveryY,
        tone: node.tone ?? "delivery",
      });
      edges.push({ from: node.id, to, flow: "delivery", label: edgeLabel });
    });
  }

  const maxX = Math.max(
    ...nodes.map((n) => n.x + (n.w ?? NODE_W) / 2),
    ...(groups ?? []).map((g) => g.x + g.w),
  );
  const maxY = Math.max(
    ...nodes.map((n) => n.y + NODE_H / 2),
    ...(groups ?? []).map((g) => g.y + g.h),
  );

  return {
    viewBox: { w: maxX + 22, h: maxY + 14 },
    nodes,
    edges,
    groups,
    description: spec.description,
    mobile: {
      primary: spec.steps.map((s) => s.id),
      aside: spec.delivery?.map((d) => d.id),
    },
  };
}
