import { type TechId } from "@/data/tech";

/**
 * Data model shared by every architecture diagram on the site.
 *
 * Visual rule carried across the whole portfolio:
 *   traffic  (blue)   = runtime path: user → app → API → data
 *   delivery (orange) = automation path: code → CI → scan → image → deploy
 */
export type Flow = "traffic" | "delivery" | "neutral";

export type NodeKind =
  | "user"
  | "app"
  | "service"
  | "data"
  | "platform"
  | "security"
  | "ci"
  | "cloud"
  | "infra";

export interface GraphNode {
  id: string;
  label: string;
  /** Secondary line, usually the concrete technology. */
  sublabel?: string;
  tech?: TechId;
  /** Center coordinates in viewBox units. */
  x: number;
  y: number;
  w?: number;
  h?: number;
  kind?: NodeKind;
  /** Short explanation shown in the tooltip on hover / focus. */
  tooltip?: string;
  /** Extra bullet lines in the tooltip (e.g. Azure services). */
  details?: string[];
  /** Node ids that light up together with this node (e.g. CI/CD → whole delivery path). */
  highlights?: string[];
  tone?: Flow;
  /** Render the node without the surrounding box (used for "User"). */
  ghost?: boolean;
}

export interface GraphEdge {
  from: string;
  to: string;
  flow?: Flow;
  label?: string;
  /**
   * auto: straight when aligned, otherwise vertical-then-horizontal.
   * h-v: leave horizontally, then turn vertical.
   * v-h: leave vertically, then turn horizontal.
   */
  route?: "auto" | "straight" | "h-v" | "v-h";
  /** Number of moving packets (0-3). Default 1. */
  packets?: number;
  /** Seconds for one packet trip. Default 4. */
  duration?: number;
  dashed?: boolean;
  /** Optional id, defaults to `${from}->${to}`. */
  id?: string;
}

export interface GraphGroup {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: Flow;
  tech?: TechId;
  /** Second-level group (drawn with a lighter border). */
  nested?: boolean;
}

export interface Graph {
  viewBox: { w: number; h: number };
  nodes: GraphNode[];
  edges: GraphEdge[];
  groups?: GraphGroup[];
  /**
   * Simplified vertical layout for small screens.
   * `primary` is the main path in order; `aside` are supporting nodes shown as chips.
   */
  mobile?: { primary: string[]; aside?: string[] };
  /** Accessible summary of what the diagram shows. */
  description?: string;
}
