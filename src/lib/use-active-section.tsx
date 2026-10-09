import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/router";

/**
 * Tracks which `[data-section]` element currently owns the viewport.
 * Shared by the navbar (active link) and the section spine.
 */
type ActiveSectionContextValue = {
  active: string | null;
  sections: string[];
};

const ActiveSectionContext = createContext<ActiveSectionContextValue>({
  active: null,
  sections: [],
});

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [active, setActive] = useState<string | null>(null);
  const [sections, setSections] = useState<string[]>([]);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section]"),
    );
    setSections(elements.map((el) => el.dataset.section as string));
    setActive(elements[0]?.dataset.section ?? null);

    if (elements.length === 0) return;

    // Track visibility ratio per section and pick the most visible one
    // within a band near the top of the viewport.
    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.section as string;
          ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let best: string | null = null;
        let bestRatio = 0;
        for (const el of elements) {
          const id = el.dataset.section as string;
          const r = ratios.get(id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = id;
          }
        }
        if (best) setActive(best);
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [router.asPath]);

  const value = useMemo(() => ({ active, sections }), [active, sections]);
  return (
    <ActiveSectionContext.Provider value={value}>
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function useActiveSection() {
  return useContext(ActiveSectionContext);
}
