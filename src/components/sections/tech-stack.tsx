import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

import { AnimatePresence } from "framer-motion";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/motion";

import type { Flow } from "@/components/diagrams/types";
import {
  AlsoWorkedWith,
  StackModules,
} from "@/components/sections/tech-stack-panel";
import Badge, { type BadgeTone } from "@/components/ui/badge";
import Reveal from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import { STACK, STACK_VERB_LABELS } from "@/data/stack";
import { useMediaQuery } from "@/lib/use-media-query";
import { classNames } from "@/utility/classNames";

/** Blue = runtime traffic, ember = delivery, neutral otherwise. */
const TONE: Record<Flow, { bar: string; badge: BadgeTone }> = {
  traffic: { bar: "bg-accent", badge: "accent" },
  delivery: { bar: "bg-ember", badge: "ember" },
  neutral: { bar: "bg-border-strong", badge: "neutral" },
};

const INITIAL_CATEGORY = "frontend";
const HOVER_DELAY_MS = 140;

export default function TechStack() {
  const uid = useId();
  const reduced = useReducedMotion() ?? false;
  const isVertical = useMediaQuery("(min-width: 768px)", true);

  const [selectedId, setSelectedId] = useState(INITIAL_CATEGORY);
  const [panelFocused, setPanelFocused] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverTimer = useRef<number | null>(null);

  const selectedIndex = Math.max(
    0,
    STACK.findIndex((c) => c.id === selectedId),
  );
  const active = STACK[selectedIndex];
  const panelId = `${uid}-panel`;
  const tabId = (id: string) => `${uid}-tab-${id}`;

  const clearHover = useCallback(() => {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  }, []);
  useEffect(() => clearHover, [clearHover]);

  // Hovering a tab with a mouse selects it after a short delay; touch and pen
  // go through the regular click.
  const hoverSelect = (id: string) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    clearHover();
    hoverTimer.current = window.setTimeout(
      () => setSelectedId(id),
      HOVER_DELAY_MS,
    );
  };

  // Roving tabindex with automatic activation. Enter / Space are handled by
  // the native button click.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = STACK.length - 1;
    let next: number;
    switch (e.key) {
      case "ArrowDown":
      case "ArrowRight":
        next = selectedIndex === last ? 0 : selectedIndex + 1;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        next = selectedIndex === 0 ? last : selectedIndex - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    e.preventDefault();
    clearHover();
    setSelectedId(STACK[next].id);
    tabRefs.current[next]?.focus();
  };

  // Keyboard focus on the panel colorizes its modules (data-active), the
  // keyboard counterpart of the hover treatment.
  const onPanelFocus = (e: FocusEvent<HTMLDivElement>) => {
    let visible = true;
    try {
      visible = e.currentTarget.matches(":focus-visible");
    } catch {
      /* :focus-visible unsupported: treat any focus as visible */
    }
    setPanelFocused(visible);
  };

  return (
    <Section
      id="stack"
      index="02"
      eyebrow="Stack"
      title="Chosen for the whole lifecycle, not just the build."
      lead="Six groups, one responsibility each. Blue groups serve runtime traffic, orange groups move code to production."
    >
      <Reveal className="grid gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-4">
          <div
            role="tablist"
            aria-label="Stack categories"
            aria-orientation={isVertical ? "vertical" : "horizontal"}
            onKeyDown={onKeyDown}
            className="scrollbar-thin -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-1 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-1"
          >
            {STACK.map((cat, i) => {
              const selected = cat.id === selectedId;
              const tone = TONE[cat.tone];
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId(cat.id)}
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => {
                    clearHover();
                    setSelectedId(cat.id);
                  }}
                  onPointerEnter={hoverSelect(cat.id)}
                  onPointerLeave={clearHover}
                  className={classNames(
                    "relative flex min-h-[40px] shrink-0 snap-start items-center gap-2.5 rounded border px-3 py-2 text-left transition-colors duration-200 md:w-full md:gap-3 md:px-4 md:py-2.5",
                    selected
                      ? "border-border-strong bg-surface text-foreground"
                      : "border-border text-muted-foreground hover:bg-surface hover:text-foreground md:border-transparent",
                  )}
                >
                  <span
                    aria-hidden
                    className={classNames(
                      "absolute inset-y-2 left-0 hidden w-[3px] rounded-r-sm transition-opacity duration-200 md:block",
                      tone.bar,
                      selected ? "opacity-100" : "opacity-30",
                    )}
                  />
                  <Badge tone={tone.badge}>{STACK_VERB_LABELS[cat.verb]}</Badge>
                  <span className="whitespace-nowrap text-sm font-semibold">
                    {cat.label}
                  </span>
                  <span className="ml-auto hidden font-mono text-xs tabular-nums text-subtle md:inline">
                    {cat.techs.length}
                    <span className="sr-only"> technologies</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-8">
          <div
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId(active.id)}
            tabIndex={0}
            onFocus={onPanelFocus}
            onBlur={() => setPanelFocused(false)}
            className="rounded-lg border border-border bg-surface p-6 sm:p-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <StackModules
                key={active.id}
                category={active}
                reduced={reduced}
                focused={panelFocused}
              />
            </AnimatePresence>
          </div>

          <AlsoWorkedWith className="mt-8" />
        </div>
      </Reveal>
    </Section>
  );
}
