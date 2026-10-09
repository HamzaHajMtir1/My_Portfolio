import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import { useInView } from "framer-motion";

import type { Flow, Graph } from "@/components/diagrams/types";
import {
  computeHighlight,
  edgeId,
  edgePath,
  flowColorVar,
  indexAnchors,
  indexNodes,
  nodeSize,
  pathLength,
  pathMidpoint,
  type Point,
} from "@/components/diagrams/graph-utils";
import { TECH } from "@/data/tech";
import { useMotionSafe } from "@/lib/motion";
import { classNames } from "@/utility/classNames";

export interface ArchitectureGraphProps {
  graph: Graph;
  className?: string;
  /** Externally controlled active node (e.g. from a stage list). */
  activeId?: string | null;
  onActiveChange?: (id: string | null) => void; // eslint-disable-line no-unused-vars
  /** Show moving packets along edges (default true, still gated by reduced motion). */
  animated?: boolean;
  /** Renders tooltips (default true). */
  tooltips?: boolean;
  /** Dim everything that is not connected to the active node (default true). */
  focusMode?: boolean;
  /** Slightly larger type for hero usage. */
  scale?: "sm" | "md";
}

/**
 * SVG architecture diagram driven by `Graph` data.
 * - Orthogonal edges with rounded corners and arrowheads
 * - Packets travel along edges (SMIL animateMotion; paused off-screen and under reduced motion)
 * - Nodes are keyboard-focusable; hover/focus highlights connections and shows a tooltip
 * - Click / Enter pins a node so the tooltip stays; Escape clears
 */
export default function ArchitectureGraph({
  graph,
  className,
  activeId: controlledActive,
  onActiveChange,
  animated = true,
  tooltips = true,
  focusMode = true,
  scale = "md",
}: ArchitectureGraphProps) {
  const uid = useId().replace(/:/g, "");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { margin: "80px 0px 80px 0px" });
  const motionSafe = useMotionSafe();
  const showPackets = animated && motionSafe && inView;

  const [internalActive, setInternalActive] = useState<string | null>(null);
  const [pinned, setPinned] = useState(false);
  const active =
    controlledActive !== undefined ? controlledActive : internalActive;

  const setActive = useCallback(
    (id: string | null) => {
      if (controlledActive === undefined) setInternalActive(id);
      onActiveChange?.(id);
    },
    [controlledActive, onActiveChange],
  );

  const nodeMap = useMemo(() => indexNodes(graph), [graph]);
  const anchors = useMemo(() => indexAnchors(graph), [graph]);
  const highlight = useMemo(
    () => computeHighlight(graph, active),
    [graph, active],
  );

  const edges = useMemo(() => {
    const out: {
      e: Graph["edges"][number];
      id: string;
      d: string;
      length: number;
      mid: Point;
    }[] = [];
    for (const e of graph.edges) {
      const a = anchors.get(e.from);
      const b = anchors.get(e.to);
      if (!a || !b) continue;
      const { d, points } = edgePath(a, b, e.route);
      out.push({
        e,
        id: edgeId(e),
        d,
        length: pathLength(points),
        mid: pathMidpoint(points),
      });
    }
    return out;
  }, [graph, anchors]);

  // Escape clears a pinned (tapped / keyboard) selection.
  useEffect(() => {
    if (!pinned) return;
    const onKey = (ev: globalThis.KeyboardEvent) => {
      if (ev.key === "Escape") {
        setPinned(false);
        setActive(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pinned, setActive]);

  const activeNode = active ? nodeMap.get(active) : undefined;
  const { w: W, h: H } = graph.viewBox;
  const isDim = focusMode && !!active;

  const toggle = (id: string) => {
    if (pinned && active === id) {
      setPinned(false);
      setActive(null);
    } else {
      setPinned(true);
      setActive(id);
    }
  };

  const handleNodeKey = (ev: KeyboardEvent<SVGGElement>, id: string) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      toggle(id);
    }
  };

  const fontLabel = scale === "sm" ? 11.5 : 12.5;
  const fontSub = scale === "sm" ? 9.5 : 10;

  return (
    <div
      ref={wrapperRef}
      className={classNames("relative mx-auto w-full", className)}
      // Never scale a diagram past 1.15x its natural size (small chain graphs
      // in wide dialogs would otherwise balloon).
      style={{ maxWidth: W * 1.15 }}
      onMouseLeave={() => {
        if (!pinned) setActive(null);
      }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full overflow-visible"
        role="group"
        aria-label={graph.description ?? "Architecture diagram"}
        style={{ fontFamily: "var(--font-sans)" }}
      >
        <defs>
          {(["traffic", "delivery", "neutral"] as Flow[]).map((flow) => (
            <marker
              key={flow}
              id={`${uid}-arrow-${flow}`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M1 1 L9 5 L1 9 z" fill={flowColorVar(flow)} />
            </marker>
          ))}
          <marker
            id={`${uid}-arrow-dim`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path
              d="M1 1 L9 5 L1 9 z"
              fill="hsl(var(--border-strong))"
              fillOpacity={0.5}
            />
          </marker>
        </defs>

        {/* Groups (boundaries such as "Azure", "AKS cluster") */}
        {graph.groups?.map((g) => {
          const toned = g.tone && g.tone !== "neutral";
          const color = flowColorVar(g.tone);
          const GroupIcon = g.tech ? TECH[g.tech].icon : null;
          const iconIsLogo = g.tech ? TECH[g.tech].kind === "logo" : false;
          return (
            <g key={g.id} className="pointer-events-none">
              <rect
                x={g.x}
                y={g.y}
                width={g.w}
                height={g.h}
                rx={12}
                fill={toned ? color : "hsl(var(--surface))"}
                fillOpacity={toned ? 0.05 : g.nested ? 0.5 : 0.35}
                stroke={toned ? color : "hsl(var(--border))"}
                strokeOpacity={g.nested ? 0.7 : 0.9}
                strokeWidth={1}
                strokeDasharray={g.nested ? "3 4" : "6 5"}
              />
              <g transform={`translate(${g.x + 12}, ${g.y + 11})`}>
                {GroupIcon && (
                  <GroupIcon
                    width={12}
                    height={12}
                    x={0}
                    y={0}
                    className={iconIsLogo ? "" : "text-muted-foreground"}
                  />
                )}
                <text
                  x={GroupIcon ? 17 : 0}
                  y={9.5}
                  fontSize={9.5}
                  fontFamily="var(--font-mono)"
                  letterSpacing="0.14em"
                  fill="hsl(var(--muted-foreground))"
                >
                  {g.label.toUpperCase()}
                </text>
              </g>
            </g>
          );
        })}

        {/* Edges */}
        {edges.map(({ e, id, d, length, mid }) => {
          const flow = e.flow ?? "neutral";
          const lit = highlight.edges.has(id);
          const dim = isDim && !lit;
          const color = flowColorVar(flow);
          const stroke =
            flow === "neutral" ? "hsl(var(--border-strong))" : color;
          const baseOpacity = flow === "neutral" ? 0.9 : 0.5;
          const packets = Math.max(0, Math.min(3, e.packets ?? 1));
          const duration =
            e.duration ?? Math.max(2.5, Math.min(7, length / 55));
          return (
            <g key={id} className="pointer-events-none">
              <path
                d={d}
                fill="none"
                stroke={stroke}
                strokeWidth={lit ? 1.6 : 1.1}
                strokeOpacity={dim ? 0.15 : lit ? 1 : baseOpacity}
                strokeDasharray={e.dashed ? "4 4" : undefined}
                strokeLinecap="round"
                markerEnd={`url(#${uid}-arrow-${dim ? "dim" : flow})`}
                style={{
                  transition: "stroke-opacity .3s ease, stroke-width .3s ease",
                }}
              />
              {showPackets &&
                flow !== "neutral" &&
                Array.from({ length: packets }).map((_, i) => (
                  <circle
                    key={i}
                    r={lit ? 2.6 : 2}
                    fill={color}
                    opacity={dim ? 0.12 : lit ? 1 : 0.85}
                    style={{ transition: "opacity .3s ease" }}
                  >
                    <animateMotion
                      dur={`${duration}s`}
                      repeatCount="indefinite"
                      begin={`${-((i * duration) / packets)}s`}
                      path={d}
                      calcMode="linear"
                    />
                  </circle>
                ))}
              {e.label && (
                <text
                  x={mid.x}
                  y={mid.y - 6}
                  textAnchor="middle"
                  fontSize={9}
                  fontFamily="var(--font-mono)"
                  fill="hsl(var(--muted-foreground))"
                  opacity={dim ? 0.3 : 1}
                  letterSpacing="0.1em"
                  style={{ transition: "opacity .3s ease" }}
                >
                  {e.label.toUpperCase()}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {graph.nodes.map((n) => {
          const { w, h } = nodeSize(n);
          const isActive = active === n.id;
          const lit = highlight.nodes.has(n.id);
          const dim = isDim && !lit;
          const tone: Flow = n.tone ?? "neutral";
          const color = flowColorVar(tone);
          const tech = n.tech ? TECH[n.tech] : null;
          const Icon = tech?.icon ?? null;
          const isLogo = tech?.kind === "logo";
          const iconSize = n.ghost ? 16 : 18;
          const hasSub = !!n.sublabel && !n.ghost;
          const labelX = Icon ? -w / 2 + 12 + iconSize + 9 : 0;
          const anchor = Icon ? "start" : "middle";
          const describedBy =
            tooltips && (n.tooltip || n.details)
              ? `${uid}-tip-${n.id}`
              : undefined;
          const strokeColor =
            lit && tone !== "neutral"
              ? color
              : lit
              ? "hsl(var(--foreground))"
              : "hsl(var(--border-strong))";

          return (
            <g
              key={n.id}
              transform={`translate(${n.x}, ${n.y})`}
              tabIndex={0}
              role="button"
              // Name comes from the visible <text> content (label + sublabel).
              aria-describedby={describedBy}
              aria-pressed={pinned && isActive ? true : undefined}
              className="group/node cursor-default outline-none"
              onMouseEnter={() => {
                if (!pinned) setActive(n.id);
              }}
              onFocus={() => setActive(n.id)}
              onBlur={() => {
                if (!pinned) setActive(null);
              }}
              onClick={() => toggle(n.id)}
              onKeyDown={(ev) => handleNodeKey(ev, n.id)}
              style={{ opacity: dim ? 0.3 : 1, transition: "opacity .3s ease" }}
            >
              {!n.ghost && (
                <>
                  <rect
                    x={-w / 2}
                    y={-h / 2}
                    width={w}
                    height={h}
                    rx={8}
                    fill={color}
                    opacity={isActive && tone !== "neutral" ? 0.14 : 0}
                    style={{ transition: "opacity .3s ease" }}
                  />
                  <rect
                    x={-w / 2}
                    y={-h / 2}
                    width={w}
                    height={h}
                    rx={8}
                    fill="hsl(var(--elevated))"
                    stroke={strokeColor}
                    strokeOpacity={lit ? 0.95 : 0.85}
                    strokeWidth={isActive ? 1.5 : 1}
                    style={{ transition: "stroke .3s ease" }}
                  />
                  {/* Keyboard focus ring */}
                  <rect
                    x={-w / 2 - 3}
                    y={-h / 2 - 3}
                    width={w + 6}
                    height={h + 6}
                    rx={10}
                    fill="none"
                    stroke="hsl(var(--accent))"
                    strokeWidth={1.5}
                    className="opacity-0 group-focus-visible/node:opacity-100"
                  />
                  {tone !== "neutral" && (
                    <rect
                      x={-w / 2}
                      y={-h / 2 + 11}
                      width={2.5}
                      height={h - 22}
                      rx={1.25}
                      fill={color}
                      opacity={lit ? 1 : 0.7}
                    />
                  )}
                </>
              )}
              {n.ghost && (
                <>
                  <circle
                    r={h / 2 - 2}
                    fill="hsl(var(--elevated))"
                    stroke={lit ? color : "hsl(var(--border-strong))"}
                    strokeWidth={isActive ? 1.5 : 1}
                    style={{ transition: "stroke .3s ease" }}
                  />
                  <circle
                    r={h / 2 + 2}
                    fill="none"
                    stroke="hsl(var(--accent))"
                    strokeWidth={1.5}
                    className="opacity-0 group-focus-visible/node:opacity-100"
                  />
                </>
              )}
              {Icon && (
                <Icon
                  width={iconSize}
                  height={iconSize}
                  x={n.ghost ? -iconSize / 2 : -w / 2 + 12}
                  y={-iconSize / 2}
                  className={classNames(
                    isLogo
                      ? classNames(
                          "transition-[filter,opacity] duration-300",
                          lit ? "" : "opacity-80 grayscale",
                        )
                      : tone !== "neutral" && lit
                      ? ""
                      : "text-muted-foreground",
                  )}
                  style={
                    !isLogo && tone !== "neutral" && lit ? { color } : undefined
                  }
                />
              )}
              {!n.ghost && (
                <>
                  <text
                    x={labelX}
                    y={hasSub ? -2.5 : 4.5}
                    textAnchor={anchor}
                    fontSize={fontLabel}
                    fontWeight={600}
                    fill="hsl(var(--foreground))"
                    letterSpacing="-0.01em"
                  >
                    {n.label}
                  </text>
                  {hasSub && (
                    <text
                      x={labelX}
                      y={11.5}
                      textAnchor={anchor}
                      fontSize={fontSub}
                      fontFamily="var(--font-mono)"
                      fill="hsl(var(--muted-foreground))"
                      letterSpacing="0.02em"
                    >
                      {n.sublabel}
                    </text>
                  )}
                </>
              )}
              {n.ghost && (
                <text
                  x={0}
                  y={h / 2 + 13}
                  textAnchor="middle"
                  fontSize={fontSub + 0.5}
                  fontFamily="var(--font-mono)"
                  fill="hsl(var(--muted-foreground))"
                  letterSpacing="0.12em"
                >
                  {n.label.toUpperCase()}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Tooltips (HTML, positioned in percentages so they track the responsive SVG) */}
      {tooltips &&
        graph.nodes.map((n) => {
          if (!n.tooltip && !n.details) return null;
          const { h } = nodeSize(n);
          const isOpen = activeNode?.id === n.id;
          const left = (n.x / W) * 100;
          const flipUp = n.y / H > 0.7;
          const top = flipUp
            ? ((n.y - h / 2) / H) * 100
            : ((n.y + h / 2 + (n.ghost ? 16 : 0)) / H) * 100;
          return (
            <div
              key={n.id}
              id={`${uid}-tip-${n.id}`}
              role="tooltip"
              aria-hidden={!isOpen}
              className={classNames(
                "pointer-events-none absolute z-10 w-max max-w-[230px] rounded-md border border-border bg-elevated/95 px-3 py-2 text-left shadow-card backdrop-blur-sm transition-[opacity,transform] duration-200 ease-out",
                isOpen ? "opacity-100" : "opacity-0",
                flipUp
                  ? isOpen
                    ? "-translate-x-1/2 -translate-y-full"
                    : "-translate-x-1/2 -translate-y-[calc(100%-6px)]"
                  : isOpen
                  ? "-translate-x-1/2 translate-y-0"
                  : "-translate-x-1/2 -translate-y-1.5",
              )}
              style={{
                // Keep tooltips inside the wrapper so they never widen the page.
                left: `clamp(118px, ${left}%, calc(100% - 118px))`,
                top: `${top}%`,
                marginTop: flipUp ? -10 : 10,
              }}
            >
              <p className="text-xs font-semibold text-foreground">
                {n.label}
                {n.sublabel && (
                  <span className="ml-1.5 font-mono text-[10px] font-normal text-muted-foreground">
                    {n.sublabel}
                  </span>
                )}
              </p>
              {n.tooltip && (
                <p className="mt-1 text-[11.5px] leading-snug text-muted-foreground">
                  {n.tooltip}
                </p>
              )}
              {n.details && (
                <ul className="mt-1.5 space-y-0.5">
                  {n.details.map((d) => (
                    <li
                      key={d}
                      className="flex items-center gap-1.5 font-mono text-[10.5px] text-foreground/90"
                    >
                      <span
                        aria-hidden
                        className="h-1 w-1 rounded-full"
                        style={{
                          background: flowColorVar(n.tone ?? "traffic"),
                        }}
                      />
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
    </div>
  );
}
