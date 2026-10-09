import { useEffect, useState } from "react";

import { useReducedMotion, type Variants } from "framer-motion";

/** Shared easing: fast start, long settle. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const DURATION = {
  fast: 0.25,
  base: 0.5,
  slow: 0.8,
} as const;

/** Trigger reveal animations once, a little before the element is fully in view. */
export const VIEWPORT_ONCE = {
  once: true,
  margin: "-12% 0px -8% 0px",
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE_OUT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.base, ease: EASE_OUT },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.base, ease: EASE_OUT },
  },
};

export const staggerContainer = (
  stagger = 0.08,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/**
 * Hydration-safe prefers-reduced-motion.
 * framer resolves useReducedMotion to null on the server and to the real
 * value on the first client render, which lets server and client markup
 * diverge for users who prefer reduced motion. This version reports false
 * until the component has mounted, so the first client render always
 * matches SSR; the reduced-motion branch applies right after mount.
 */
export function useReducedMotionSafe(): boolean {
  const reduced = useReducedMotion();
  const mounted = useMounted();
  return mounted ? !!reduced : false;
}

/**
 * True when decorative motion (packets, sweeps, magnetic hover, parallax)
 * may run. Same hydration guarantee as useReducedMotionSafe.
 */
export function useMotionSafe(): boolean {
  return !useReducedMotionSafe();
}
