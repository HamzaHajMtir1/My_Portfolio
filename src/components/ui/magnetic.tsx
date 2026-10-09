import { useRef, type ReactNode, type PointerEvent } from "react";

import { motion, useMotionValue, useSpring } from "framer-motion";

import { useMotionSafe } from "@/lib/motion";
import { useFinePointer } from "@/lib/use-media-query";

export interface MagneticProps {
  children: ReactNode;
  className?: string;
  /** Max travel in px. Keep it small; this should be felt, not seen. */
  strength?: number;
}

/**
 * Subtle pointer attraction for primary CTAs. Only active with a fine pointer
 * and when motion is allowed; otherwise renders children unchanged.
 */
export default function Magnetic({
  children,
  className,
  strength = 6,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const finePointer = useFinePointer();
  const motionSafe = useMotionSafe();
  const enabled = finePointer && motionSafe;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const clamp = (v: number) => Math.max(-strength, Math.min(strength, v));
    x.set(clamp(dx * 0.18));
    y.set(clamp(dy * 0.18));
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={enabled ? { x: sx, y: sy } : undefined}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}
