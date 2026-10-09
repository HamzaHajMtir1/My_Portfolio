import { useRouter } from "next/router";

import { motion, useScroll } from "framer-motion";

import { HOME_SECTIONS } from "@/data/navigation";
import { useMotionSafe } from "@/lib/motion";
import { useActiveSection } from "@/lib/use-active-section";
import { classNames } from "@/utility/classNames";

/**
 * Vertical section index pinned to the left edge of the home page on wide
 * screens: a hairline with the page's scroll progress, one dot per story
 * section, and the active section highlighted in accent blue.
 */
export default function SectionSpine() {
  const router = useRouter();
  const { active } = useActiveSection();
  const { scrollYProgress } = useScroll();
  const motionSafe = useMotionSafe();

  if (router.pathname !== "/") return null;

  return (
    <nav
      aria-label="Sections"
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 min-[1408px]:flex"
    >
      <div className="relative">
        {/* Hairline from the first dot to the last, with scroll progress on top. */}
        <span
          aria-hidden
          className="absolute bottom-2.5 left-1/2 top-2.5 w-px -translate-x-1/2 bg-border"
        >
          {motionSafe && (
            <motion.span
              className="absolute inset-0 origin-top bg-accent"
              style={{ scaleY: scrollYProgress }}
            />
          )}
        </span>

        <ol className="relative flex flex-col">
          {HOME_SECTIONS.map(({ id, label }) => {
            const isActive = id === active;
            return (
              <li key={id} className="relative">
                <a
                  href={`#${id}`}
                  aria-label={label}
                  aria-current={isActive ? "true" : undefined}
                  className="group relative flex h-6 w-6 items-center justify-center rounded-full"
                >
                  <span
                    className={classNames(
                      "block h-1.5 w-1.5 rounded-full transition-[background-color,transform] duration-300 ease-out",
                      isActive
                        ? "scale-125 bg-accent ring-1 ring-accent ring-offset-2 ring-offset-background"
                        : "bg-border-strong group-hover:bg-foreground",
                    )}
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap rounded-sm border border-border bg-elevated px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    {label}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
