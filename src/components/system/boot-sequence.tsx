import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

import { hasBooted, markBooted } from "@/components/system/boot-storage";
import { BOOT_LINES, REPLAY_BOOT_EVENT } from "@/data/system";
import { EASE_OUT } from "@/lib/motion";
import { classNames } from "@/utility/classNames";

/** Delay between terminal lines; the pause on the success line; the fade. */
const STEP_MS = 170;
const HOLD_MS = 400;
const FADE_S = 0.35;
/** Steps 1..n reveal BOOT_LINES; FINAL_STEP reveals the success line. */
const FINAL_STEP = BOOT_LINES.length + 1;
const COMMAND = "$ deploy portfolio --env=production";

/**
 * "Deploying portfolio" micro-interaction shown once per browser, or on
 * demand via REPLAY_BOOT_EVENT. Fade-out starts at ~1.1s (4 × 170ms + 400ms);
 * any key, click or the Skip button ends it immediately. Nothing renders on
 * the server.
 */
export default function BootSequence() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const timers = useRef<number[]>([]);
  const running = useRef(false);

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const finish = useCallback(() => {
    if (!running.current) return;
    running.current = false;
    clearTimers();
    markBooted();
    setVisible(false);
  }, [clearTimers]);

  const start = useCallback(() => {
    if (running.current) return;
    running.current = true;
    setStep(0);
    setVisible(true);
    for (let i = 1; i <= FINAL_STEP; i++) {
      timers.current.push(
        window.setTimeout(() => {
          // Real time since navigation start, shown on the success line.
          if (i === FINAL_STEP) setElapsed(Math.round(performance.now()));
          setStep(i);
        }, i * STEP_MS),
      );
    }
    timers.current.push(
      window.setTimeout(finish, FINAL_STEP * STEP_MS + HOLD_MS),
    );
  }, [finish]);

  // First visit only, and never when the user prefers reduced motion.
  useEffect(() => {
    if (reduced || hasBooted()) return;
    start();
    return () => {
      clearTimers();
      running.current = false;
    };
  }, [reduced, start, clearTimers]);

  // Explicit replay from the status panel.
  useEffect(() => {
    const onReplay = () => start();
    window.addEventListener(REPLAY_BOOT_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_BOOT_EVENT, onReplay);
  }, [start]);

  // While visible: any key skips, and the page behind does not scroll.
  useEffect(() => {
    if (!visible) return;
    const onKey = () => finish();
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [visible, finish]);

  const done = step >= FINAL_STEP;
  const lineMotion = {
    initial: { opacity: 0, y: 3 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.18, ease: EASE_OUT },
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.12 } }}
          exit={{
            opacity: 0,
            transition: { duration: FADE_S, ease: EASE_OUT },
          }}
          onClick={finish}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background"
        >
          <div className="w-full max-w-md px-6">
            <div aria-hidden className="font-mono text-[13px] leading-6">
              <p className="text-foreground">{COMMAND}</p>
              <ol className="mt-3 space-y-1">
                {BOOT_LINES.map((line, i) => {
                  if (step <= i) return null;
                  const ok = step > i + 1;
                  return (
                    <motion.li
                      key={line}
                      {...lineMotion}
                      className="flex items-baseline justify-between gap-4 text-muted-foreground"
                    >
                      <span>{line}</span>
                      <span
                        className={classNames(
                          "transition-colors duration-200",
                          ok ? "text-success" : "text-subtle",
                        )}
                      >
                        {ok ? "ok" : "…"}
                      </span>
                    </motion.li>
                  );
                })}
                {done && (
                  <motion.li
                    key="done"
                    {...lineMotion}
                    className="flex items-baseline justify-between gap-4 text-foreground"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Check
                        className="h-3.5 w-3.5 text-success"
                        strokeWidth={2.5}
                      />
                      Deployment successful
                    </span>
                    <span className="text-subtle">
                      ready in{" "}
                      {elapsed >= 10000
                        ? `${(elapsed / 1000).toFixed(1)}s`
                        : `${elapsed}ms`}
                    </span>
                  </motion.li>
                )}
              </ol>
            </div>

            {/* Delivery (ember) hands over to traffic (accent) on the final line. */}
            <div
              aria-hidden
              className="mt-5 h-px w-full overflow-hidden bg-border"
            >
              <motion.div
                className={classNames(
                  "h-full w-full origin-left transition-colors duration-300",
                  done ? "bg-accent" : "bg-ember",
                )}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: step / FINAL_STEP }}
                transition={{ duration: STEP_MS / 1000, ease: "linear" }}
              />
            </div>

            <div className="mt-3 flex items-center justify-end">
              <span className="sr-only">
                {done ? "Portfolio ready." : "Loading portfolio."}
              </span>
              <button
                type="button"
                onClick={finish}
                aria-label="Skip intro"
                className="-mr-3 inline-flex h-10 items-center rounded px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-200 hover:bg-surface-2 hover:text-foreground"
              >
                Skip
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
