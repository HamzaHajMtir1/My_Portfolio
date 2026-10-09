import type {
  Flow,
  Graph,
  GraphEdge,
  GraphGroup,
  GraphNode,
} from "@/components/diagrams/types";

export const NODE_W = 128;
export const NODE_H = 46;
export const GHOST_W = 96;
export const GHOST_H = 40;

export type Point = { x: number; y: number };

/** Anything an edge can attach to: a node or a group boundary. */
export interface Anchor {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  isGroup?: boolean;
}

export function nodeSize(n: GraphNode) {
  return {
    w: n.w ?? (n.ghost ? GHOST_W : NODE_W),
    h: n.h ?? (n.ghost ? GHOST_H : NODE_H),
  };
}

export function nodeAnchor(n: GraphNode): Anchor {
  const { w, h } = nodeSize(n);
  return { id: n.id, x: n.x, y: n.y, w, h };
}

export function groupAnchor(g: GraphGroup): Anchor {
  return {
    id: g.id,
    x: g.x + g.w / 2,
    y: g.y + g.h / 2,
    w: g.w,
    h: g.h,
    isGroup: true,
  };
}

export function edgeId(e: GraphEdge) {
  return e.id ?? `${e.from}->${e.to}`;
}

const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));

/**
 * Build the polyline for an edge between two anchors, leaving and entering
 * on the nearest sides, then round the corners into an SVG path.
 */
export function edgePath(
  a: Anchor,
  b: Anchor,
  route: GraphEdge["route"] = "auto",
  radius = 10,
): { d: string; points: Point[] } {
  let pts: Point[];

  if (b.isGroup) {
    pts = pathToGroup(a, b);
    return { d: roundedPath(pts, radius), points: pts };
  }

  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const alignedX = Math.abs(dx) < 2;
  const alignedY = Math.abs(dy) < 2;

  if (route === "straight" || alignedX || alignedY) {
    if (alignedX) {
      const sign = dy >= 0 ? 1 : -1;
      pts = [
        { x: a.x, y: a.y + (sign * a.h) / 2 },
        { x: b.x, y: b.y - (sign * b.h) / 2 },
      ];
    } else if (alignedY) {
      const sign = dx >= 0 ? 1 : -1;
      pts = [
        { x: a.x + (sign * a.w) / 2, y: a.y },
        { x: b.x - (sign * b.w) / 2, y: b.y },
      ];
    } else {
      pts = [
        { x: a.x, y: a.y },
        { x: b.x, y: b.y },
      ];
    }
  } else if (route === "h-v") {
    const sx = dx >= 0 ? 1 : -1;
    const sy = dy >= 0 ? 1 : -1;
    pts = [
      { x: a.x + (sx * a.w) / 2, y: a.y },
      { x: b.x, y: a.y },
      { x: b.x, y: b.y - (sy * b.h) / 2 },
    ];
  } else if (route === "v-h") {
    const sx = dx >= 0 ? 1 : -1;
    const sy = dy >= 0 ? 1 : -1;
    pts = [
      { x: a.x, y: a.y + (sy * a.h) / 2 },
      { x: a.x, y: b.y },
      { x: b.x - (sx * b.w) / 2, y: b.y },
    ];
  } else {
    const sy = dy >= 0 ? 1 : -1;
    const start = { x: a.x, y: a.y + (sy * a.h) / 2 };
    const end = { x: b.x, y: b.y - (sy * b.h) / 2 };
    const midY = (start.y + end.y) / 2;
    pts = [start, { x: a.x, y: midY }, { x: b.x, y: midY }, end];
  }

  return { d: roundedPath(pts, radius), points: pts };
}

/** Edge from a node into the nearest side of a group boundary. */
function pathToGroup(a: Anchor, g: Anchor): Point[] {
  const left = g.x - g.w / 2;
  const right = g.x + g.w / 2;
  const top = g.y - g.h / 2;
  const bottom = g.y + g.h / 2;
  const pad = 18;

  const aRight = a.x + a.w / 2;
  const aLeft = a.x - a.w / 2;
  const aBottom = a.y + a.h / 2;
  const aTop = a.y - a.h / 2;

  if (aRight < left) {
    const endY = clamp(a.y, top + pad, bottom - pad);
    if (Math.abs(endY - a.y) < 2) {
      return [
        { x: aRight, y: a.y },
        { x: left, y: a.y },
      ];
    }
    const midX = (aRight + left) / 2;
    return [
      { x: aRight, y: a.y },
      { x: midX, y: a.y },
      { x: midX, y: endY },
      { x: left, y: endY },
    ];
  }
  if (aLeft > right) {
    const endY = clamp(a.y, top + pad, bottom - pad);
    if (Math.abs(endY - a.y) < 2) {
      return [
        { x: aLeft, y: a.y },
        { x: right, y: a.y },
      ];
    }
    const midX = (aLeft + right) / 2;
    return [
      { x: aLeft, y: a.y },
      { x: midX, y: a.y },
      { x: midX, y: endY },
      { x: right, y: endY },
    ];
  }
  if (aBottom < top) {
    const endX = clamp(a.x, left + pad, right - pad);
    if (Math.abs(endX - a.x) < 2) {
      return [
        { x: a.x, y: aBottom },
        { x: a.x, y: top },
      ];
    }
    const midY = (aBottom + top) / 2;
    return [
      { x: a.x, y: aBottom },
      { x: a.x, y: midY },
      { x: endX, y: midY },
      { x: endX, y: top },
    ];
  }
  // a is below the group
  const endX = clamp(a.x, left + pad, right - pad);
  if (Math.abs(endX - a.x) < 2) {
    return [
      { x: a.x, y: aTop },
      { x: a.x, y: bottom },
    ];
  }
  const midY = (aTop + bottom) / 2;
  return [
    { x: a.x, y: aTop },
    { x: a.x, y: midY },
    { x: endX, y: midY },
    { x: endX, y: bottom },
  ];
}

/** Converts a polyline into a path with rounded corners. */
export function roundedPath(pts: Point[], r: number): string {
  if (pts.length < 2) return "";
  if (pts.length === 2)
    return `M${f(pts[0].x)},${f(pts[0].y)} L${f(pts[1].x)},${f(pts[1].y)}`;

  let d = `M${f(pts[0].x)},${f(pts[0].y)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p0 = pts[i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const v1 = { x: p1.x - p0.x, y: p1.y - p0.y };
    const v2 = { x: p2.x - p1.x, y: p2.y - p1.y };
    const l1 = Math.hypot(v1.x, v1.y);
    const l2 = Math.hypot(v2.x, v2.y);
    const rr = Math.min(r, l1 / 2, l2 / 2);
    if (l1 === 0 || l2 === 0 || rr <= 0) {
      d += ` L${f(p1.x)},${f(p1.y)}`;
      continue;
    }
    const c1 = { x: p1.x - (v1.x / l1) * rr, y: p1.y - (v1.y / l1) * rr };
    const c2 = { x: p1.x + (v2.x / l2) * rr, y: p1.y + (v2.y / l2) * rr };
    d += ` L${f(c1.x)},${f(c1.y)} Q${f(p1.x)},${f(p1.y)} ${f(c2.x)},${f(c2.y)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L${f(last.x)},${f(last.y)}`;
  return d;
}

function f(n: number) {
  return Math.round(n * 100) / 100;
}

export function pathLength(pts: Point[]) {
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }
  return len;
}

/** Midpoint along a polyline (by length), used to place edge labels. */
export function pathMidpoint(pts: Point[]): Point {
  const total = pathLength(pts);
  let remaining = total / 2;
  for (let i = 1; i < pts.length; i++) {
    const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    if (remaining <= seg) {
      const t = seg === 0 ? 0 : remaining / seg;
      return {
        x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t,
        y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t,
      };
    }
    remaining -= seg;
  }
  return pts[pts.length - 1];
}

/** Map node id → node for quick lookup. */
export function indexNodes(graph: Graph) {
  const map = new Map<string, GraphNode>();
  for (const n of graph.nodes) map.set(n.id, n);
  return map;
}

/** Map id → anchor for nodes and groups. */
export function indexAnchors(graph: Graph) {
  const map = new Map<string, Anchor>();
  for (const n of graph.nodes) map.set(n.id, nodeAnchor(n));
  for (const g of graph.groups ?? []) map.set(g.id, groupAnchor(g));
  return map;
}

/**
 * Given an active node, compute the set of node and edge ids that should be
 * highlighted: the node itself, its direct neighbours and their edges, plus
 * any explicit `highlights` group (and the edges between those ids).
 */
export function computeHighlight(graph: Graph, activeId: string | null) {
  const nodes = new Set<string>();
  const edges = new Set<string>();
  if (!activeId) return { nodes, edges };

  const active = graph.nodes.find((n) => n.id === activeId);
  nodes.add(activeId);

  for (const e of graph.edges) {
    if (e.from === activeId || e.to === activeId) {
      edges.add(edgeId(e));
      nodes.add(e.from);
      nodes.add(e.to);
    }
  }

  if (active?.highlights?.length) {
    const group = new Set([activeId, ...active.highlights]);
    group.forEach((id) => nodes.add(id));
    for (const e of graph.edges) {
      if (group.has(e.from) && group.has(e.to)) edges.add(edgeId(e));
    }
  }

  return { nodes, edges };
}

export function flowColorVar(flow: Flow | undefined) {
  switch (flow) {
    case "traffic":
      return "hsl(var(--accent))";
    case "delivery":
      return "hsl(var(--ember))";
    default:
      return "hsl(var(--border-strong))";
  }
}
