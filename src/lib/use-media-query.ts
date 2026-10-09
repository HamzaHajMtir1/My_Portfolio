import { useEffect, useState } from "react";

/**
 * SSR-safe media query hook. Returns `initial` on the server and first paint,
 * then the real match after mount.
 */
export function useMediaQuery(query: string, initial = false): boolean {
  const [matches, setMatches] = useState(initial);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/** Devices with a precise pointer (mouse / trackpad). Used to enable hover-only polish. */
export function useFinePointer(): boolean {
  return useMediaQuery("(hover: hover) and (pointer: fine)", false);
}
