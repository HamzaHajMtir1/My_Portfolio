/**
 * Facts about this site surfaced by the boot sequence and the status panel.
 * Both are visual storytelling devices and are labelled as illustrative in
 * the UI, so every value here must stay true for this deployment.
 */

/** localStorage flag set once the boot sequence has played or been skipped. */
export const BOOT_STORAGE_KEY = "hhm:booted";

/** Window event that replays the boot sequence (dispatched by SystemStatus). */
export const REPLAY_BOOT_EVENT = "portfolio:replay-boot";

/** Terminal lines shown by the boot sequence, in order. */
export const BOOT_LINES = [
  "Initializing system",
  "Loading portfolio",
  "Connecting services",
] as const;

export type SystemTone = "success" | "accent" | "ember" | "neutral";

export interface SystemRow {
  label: string;
  value: string;
  /** success = health, accent = runtime, ember = delivery, neutral = plain fact. */
  tone: SystemTone;
  /** Short mono status word shown next to the label. */
  status?: string;
}

/**
 * Static rows. The Build and Theme rows are computed at render time in
 * SystemStatus (`getBuildRow()` and next-themes respectively).
 */
export const SYSTEM_ROWS: SystemRow[] = [
  {
    label: "Frontend",
    value: "Next.js 13 · statically rendered pages",
    status: "online",
    tone: "success",
  },
  {
    label: "Hosting",
    value: "Vercel · deploys on push to GitHub",
    status: "operational",
    tone: "ember",
  },
  {
    label: "Security",
    value: "HTTP security headers · rate-limited contact API",
    status: "active",
    tone: "accent",
  },
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * "04 Sep 2026" from an ISO timestamp. Hand-formatted (UTC) so the server and
 * the client produce the same string regardless of locale or ICU data.
 */
export function formatBuildDate(iso: string | undefined): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${day} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/** Build row from the values next.config.js inlines at build time. */
export function getBuildRow(): SystemRow {
  const sha = process.env.NEXT_PUBLIC_BUILD_SHA || "local";
  const date = formatBuildDate(process.env.NEXT_PUBLIC_BUILD_TIME);
  return {
    label: "Build",
    value: date ? `${sha} · ${date}` : sha,
    tone: "neutral",
  };
}
