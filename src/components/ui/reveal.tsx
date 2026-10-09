import { type ElementType, type ReactNode } from "react";

import { motion, type Variants } from "framer-motion";

import { EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion";

/*
 * Reveal components always render motion elements so server and client
 * markup match. Reduced motion is handled centrally by
 * <MotionConfig reducedMotion="user"> in _app.tsx, which drops the transform
 * part of these animations and keeps the short opacity fade.
 */

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
  /** Vertical travel in px. */
  y?: number;
  /** Animate immediately on mount instead of when scrolled into view. */
  immediate?: boolean;
  as?: "div" | "section" | "header" | "li" | "ul" | "p" | "span" | "article";
  duration?: number;
  /** false keeps the element painted (opacity 1) and only moves it. Use for above-the-fold content so it counts toward LCP right away. */
  fade?: boolean;
}

/** Fade + rise reveal, once, when scrolled into view. */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  immediate = false,
  as = "div",
  duration = 0.55,
  fade = true,
}: RevealProps) {
  const Tag = motion[as] as ElementType;

  const variants: Variants = {
    hidden: { opacity: fade ? 0 : 1, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: EASE_OUT, delay },
    },
  };

  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: VIEWPORT_ONCE })}
    >
      {children}
    </Tag>
  );
}

export interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol" | "section";
  immediate?: boolean;
}

/** Staggers direct RevealItem children. */
export function RevealGroup({
  children,
  className,
  stagger = 0.07,
  delay = 0,
  as = "div",
  immediate = false,
}: RevealGroupProps) {
  const Tag = motion[as] as ElementType;
  return (
    <Tag
      className={className}
      initial="hidden"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: VIEWPORT_ONCE })}
    >
      {children}
    </Tag>
  );
}

export interface RevealItemProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article" | "span";
  y?: number;
  fade?: boolean;
}

export function RevealItem({
  children,
  className,
  as = "div",
  y = 16,
  fade = true,
}: RevealItemProps) {
  const Tag = motion[as] as ElementType;
  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: fade ? 0 : 1, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_OUT },
        },
      }}
    >
      {children}
    </Tag>
  );
}
