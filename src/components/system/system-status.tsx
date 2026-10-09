import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, RotateCcw, X } from "lucide-react";
import { useTheme } from "next-themes";

import Button from "@/components/ui/button";
import StatusDot from "@/components/ui/status-dot";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import {
  getBuildRow,
  REPLAY_BOOT_EVENT,
  SYSTEM_ROWS,
  type SystemRow,
  type SystemTone,
} from "@/data/system";
import { EASE_OUT, useMotionSafe } from "@/lib/motion";
import { classNames } from "@/utility/classNames";

const toneText: Record<SystemTone, string> = {
  success: "text-success",
  accent: "text-accent",
  ember: "text-ember",
  neutral: "text-muted-foreground",
};

const FOCUSABLE = "a[href], button:not([disabled])";

/**
 * Floating "System online" pill that opens a small illustrative status panel:
 * true facts about this site (stack, hosting, security, build, theme), not
 * live monitoring. Custom non-modal dialog: Escape, outside click and the
 * close button dismiss it; focus returns to the pill.
 */
export default function SystemStatus() {
  const id = useId();
  const panelId = `${id}-panel`;
  const titleId = `${id}-title`;
  const { resolvedTheme } = useTheme();
  const motionSafe = useMotionSafe();

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }, []);

  // Escape and outside click while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, close]);

  // Move focus into the panel when it opens.
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  // Keep Tab inside the panel while it is open.
  const onPanelKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const items = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
    );
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const replayBoot = () => {
    close();
    window.dispatchEvent(new Event(REPLAY_BOOT_EVENT));
  };

  const rows: SystemRow[] = [
    ...SYSTEM_ROWS,
    getBuildRow(),
    {
      label: "Theme",
      value: mounted && resolvedTheme ? resolvedTheme : "—",
      tone: "neutral",
    },
  ];

  return (
    <div
      ref={rootRef}
      className="fixed bottom-4 left-4 z-40 print:hidden sm:bottom-5 sm:left-5"
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-haspopup="dialog"
        className="flex h-10 w-10 items-center justify-center gap-2 rounded-full border border-border bg-elevated/90 px-0 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground backdrop-blur transition-colors duration-200 hover:border-border-strong hover:text-foreground sm:w-auto sm:justify-start sm:px-3"
      >
        <StatusDot tone="success" pulse size={7} />
        <span className="sr-only sm:not-sr-only">System online</span>
      </button>

      <AnimatePresence>
        {mounted && open && (
          <motion.div
            key="panel"
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-labelledby={titleId}
            onKeyDown={onPanelKeyDown}
            initial={motionSafe ? { opacity: 0, scale: 0.96, y: 6 } : false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.98,
              y: 4,
              transition: { duration: 0.16 },
            }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="absolute bottom-full left-0 mb-3 w-[300px] max-w-[calc(100vw-2.5rem)] origin-bottom-left rounded-lg border border-border bg-elevated p-4 shadow-card"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id={titleId}
                  className="text-sm font-semibold text-foreground"
                >
                  System status
                </h2>
                <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                  Illustrative panel: facts about this site, not live
                  monitoring.
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => close()}
                aria-label="Close system status"
                className="-mr-1.5 -mt-1.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded text-muted-foreground transition-colors duration-200 hover:bg-surface-2 hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <dl className="mt-3 divide-y divide-border border-y border-border font-mono text-xs">
              {rows.map((row) => (
                <div key={row.label} className="py-2.5">
                  <dt className="flex items-center justify-between gap-3">
                    <span className="text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                      {row.label}
                    </span>
                    {row.status && (
                      <span
                        className={classNames(
                          "inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em]",
                          toneText[row.tone],
                        )}
                      >
                        <StatusDot tone={row.tone} size={6} />
                        {row.status}
                      </span>
                    )}
                  </dt>
                  <dd className="mt-1 leading-snug text-foreground">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-3 flex flex-wrap items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={replayBoot}
                icon={<RotateCcw className="h-3.5 w-3.5" />}
              >
                Replay boot
              </Button>
              <Button
                variant="ghost"
                size="sm"
                href={siteMetadata.siteRepo}
                external
                trailingIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
              >
                Source
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
