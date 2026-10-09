import { useRef } from "react";

import {
  Briefcase,
  GraduationCap,
  Target,
  type LucideIcon,
} from "lucide-react";

import TechChips from "@/components/activities/tech-chips";
import TimelineSpine, {
  TimelineRow,
} from "@/components/activities/timeline-spine";
import Badge from "@/components/ui/badge";
import Reveal, { RevealGroup } from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import StatusDot from "@/components/ui/status-dot";
import {
  CURRENT_FOCUS,
  JOURNEY,
  type JourneyItem,
  type JourneyKind,
} from "@/data/journey";

const KIND_ICON: Record<JourneyKind, LucideIcon> = {
  education: GraduationCap,
  experience: Briefcase,
  goal: Target,
};

/** Where the road is heading: pinned above the history it grows out of. */
function NowCard() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-accent/40 bg-surface p-6">
      <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-accent" />
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-2.5">
            <StatusDot tone="accent" pulse />
            {CURRENT_FOCUS.title} · current focus
          </p>
          <h3 className="text-balance mt-3 text-display-sm text-foreground">
            {CURRENT_FOCUS.headline}
          </h3>
          <p className="text-pretty mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
            {CURRENT_FOCUS.description}
          </p>
        </div>
        <div className="lg:col-span-5 lg:justify-self-end lg:pt-7">
          <TechChips ids={CURRENT_FOCUS.techs} label="Current focus" />
        </div>
      </div>
    </div>
  );
}

function JourneyEntry({ item }: { item: JourneyItem }) {
  const Icon = KIND_ICON[item.kind];
  const { organisation } = item;
  return (
    <div className="flex items-start gap-2.5">
      <Icon
        size={16}
        aria-hidden
        className="mt-1 shrink-0 text-muted-foreground"
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h3 className="font-semibold text-foreground">{item.title}</h3>
          {item.current && <Badge tone="success">current</Badge>}
        </div>
        <p className="mt-1 text-sm">
          {organisation.href ? (
            <a
              href={organisation.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {organisation.name}
            </a>
          ) : (
            <span className="text-muted-foreground">{organisation.name}</span>
          )}
        </p>
        {item.location && (
          <p className="mt-1 font-mono text-xs text-subtle">{item.location}</p>
        )}
        {item.description && (
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        )}
        {item.techs && item.techs.length > 0 && (
          <TechChips ids={item.techs} className="mt-3" />
        )}
      </div>
    </div>
  );
}

/**
 * Education and work, newest first, on a single spine whose blue fill tracks
 * scroll progress. The "Now" card sits on top so the direction is read first.
 */
export default function ExperienceTimeline() {
  const listRef = useRef<HTMLDivElement>(null);

  return (
    <Section
      id="experience"
      index="06"
      eyebrow="Journey"
      title="Learning, building, shipping. In that order, on repeat."
      lead="Education and work so far, newest first, with where the road is heading now."
    >
      <Reveal>
        <NowCard />
      </Reveal>

      <div ref={listRef} className="relative mt-10">
        <TimelineSpine target={listRef} />
        <RevealGroup as="ol" className="space-y-10">
          {JOURNEY.map((item, i) => {
            const previous = JOURNEY[i - 1];
            const phase =
              !previous || previous.phase !== item.phase
                ? item.phase
                : undefined;
            return (
              <TimelineRow
                key={item.id}
                label={phase}
                date={item.date}
                current={item.current}
              >
                <JourneyEntry item={item} />
              </TimelineRow>
            );
          })}
        </RevealGroup>
      </div>
    </Section>
  );
}
