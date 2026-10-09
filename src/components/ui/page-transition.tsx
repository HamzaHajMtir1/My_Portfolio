import { useEffect, useState, type ReactNode } from "react";

import { motion } from "framer-motion";

import { EASE_OUT } from "@/lib/motion";

export interface PageTransitionProps {
  children: ReactNode;
  /** Changes when the route changes (pathname, not asPath: hash links must not re-run it). */
  routeKey: string;
}

/**
 * Soft entrance on client-side route changes only. The very first render
 * (server HTML + hydration) is left untouched so the page paints immediately
 * and the largest contentful paint is not delayed by JavaScript. No exit
 * animation on purpose: the next page mounts immediately so hash links
 * (/#about) can scroll to their target.
 */
export default function PageTransition({
  children,
  routeKey,
}: PageTransitionProps) {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  return (
    <motion.div
      key={routeKey}
      initial={hydrated ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
