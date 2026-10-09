import { type BadgeTone } from "@/components/ui/badge";
import { type Position, type Workshop } from "@/data/activities";

/**
 * Badge tones for activity data, following the site rule: blue = the thing
 * that runs (a chapter role, a workshop being delivered), ember = delivery
 * under pressure (volunteering on an organising committee, a hackathon),
 * neutral otherwise.
 */
export const POSITION_TONE: Record<Position["type"], BadgeTone> = {
  EXCOM: "accent",
  volunteer: "ember",
  membership: "neutral",
};

export const WORKSHOP_TONE: Record<Workshop["type"], BadgeTone> = {
  workshop: "accent",
  event: "neutral",
  hackathon: "ember",
};

/** Tiny neutral chip used for workshop topics. */
export const TOPIC_CHIP =
  "rounded-sm border border-border bg-surface-2 px-1.5 py-0.5 text-[11px] font-medium leading-snug text-muted-foreground";
