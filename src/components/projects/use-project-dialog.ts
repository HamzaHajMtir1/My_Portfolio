import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { Project } from "@/data/projects";

export interface UseProjectDialogOptions {
  /**
   * Open the project named by `location.hash` on mount and on `hashchange`.
   * Turn it off when two instances share a page (home: FeaturedProject and
   * ProjectShowcase) so only one of them answers a deep link.
   */
  deepLink?: boolean;
}

export interface ProjectDialogState {
  /**
   * Project shown in the dialog. It stays set after `close()` so the dialog
   * can keep rendering it through its exit transition; read `open` for state.
   */
  current: Project | null;
  open: boolean;
  openProject: (slug: string) => void; // eslint-disable-line no-unused-vars
  close: () => void;
  prev: () => void;
  next: () => void;
}

interface DialogState {
  slug: string | null;
  open: boolean;
}

const CLOSED: DialogState = { slug: null, open: false };

function readHashSlug() {
  return window.location.hash.replace(/^#/, "");
}

function writeHash(slug: string) {
  window.history.replaceState(null, "", `#${slug}`);
}

/** Drops the hash only while it still points at the project being closed. */
function clearHash(slug: string | null) {
  if (!slug || readHashSlug() !== slug) return;
  const { pathname, search } = window.location;
  window.history.replaceState(null, "", pathname + search);
}

/**
 * Shared state for the project case-study dialog: which project is open,
 * prev / next through `projects`, and a `#slug` hash that mirrors the open
 * project so case studies can be linked to (/projects#taktak).
 */
export function useProjectDialog(
  projects: Project[],
  options: UseProjectDialogOptions = {},
): ProjectDialogState {
  const { deepLink = true } = options;
  const [state, setState] = useState<DialogState>(CLOSED);
  const slugRef = useRef<string | null>(null);

  useEffect(() => {
    slugRef.current = state.slug;
  }, [state.slug]);

  const current = useMemo(
    () =>
      state.slug ? projects.find((p) => p.slug === state.slug) ?? null : null,
    [projects, state.slug],
  );

  const openProject = useCallback(
    (slug: string) => {
      if (!projects.some((p) => p.slug === slug)) return;
      setState({ slug, open: true });
      writeHash(slug);
    },
    [projects],
  );

  const close = useCallback(() => {
    clearHash(slugRef.current);
    setState((s) => (s.open ? { ...s, open: false } : s));
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      const slug = slugRef.current;
      if (!slug || projects.length < 2) return;
      const index = projects.findIndex((p) => p.slug === slug);
      const count = projects.length;
      const target = projects[(index + direction + count) % count];
      if (target) openProject(target.slug);
    },
    [projects, openProject],
  );
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);

  useEffect(() => {
    if (!deepLink) return;
    const sync = () => {
      const slug = readHashSlug();
      if (!slug || !projects.some((p) => p.slug === slug)) return;
      // Functional update returns the same object when nothing changed so a
      // caller passing a fresh array each render cannot loop.
      setState((s) => (s.open && s.slug === slug ? s : { slug, open: true }));
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [deepLink, projects]);

  return {
    current,
    open: state.open && current !== null,
    openProject,
    close,
    prev,
    next,
  };
}
