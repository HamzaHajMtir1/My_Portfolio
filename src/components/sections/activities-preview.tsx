import NextImage from "next/image";
import Link from "next/link";

import { ArrowRight, Award, ExternalLink, GraduationCap } from "lucide-react";

import {
  POSITION_TONE,
  TOPIC_CHIP,
  WORKSHOP_TONE,
} from "@/components/activities/activity-tokens";
import TechChips from "@/components/activities/tech-chips";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import {
  CERTIFICATIONS,
  GALLERY_ALBUMS,
  POSITIONS,
  WORKSHOPS,
  type Workshop,
} from "@/data/activities";
import { CURRENT_FOCUS, JOURNEY } from "@/data/journey";

/** Three cards chosen for range: a competition, a workshop delivered, an event organised. */
const WORKSHOP_PICKS = ["ws-4", "ws-2", "ws-1"];

const recentPositions = POSITIONS.slice(0, 2);
const pickedWorkshops = WORKSHOP_PICKS.map((id) =>
  WORKSHOPS.find((w) => w.id === id),
).filter((w): w is Workshop => Boolean(w));
const cloudDegree = JOURNEY.find((item) => item.id === "epi-cloud");
const albumStrip = GALLERY_ALBUMS.slice(0, 4);

interface ModuleHeaderProps {
  label: string;
  count?: number;
  href?: string;
  linkLabel?: string;
}

/** Fixed-height eyebrow row so panel tops align across a grid row. */
function ModuleHeader({ label, count, href, linkLabel }: ModuleHeaderProps) {
  return (
    <div className="flex h-10 items-center justify-between gap-3">
      <p className="eyebrow">
        {label}
        {count !== undefined && <span className="text-subtle"> · {count}</span>}
      </p>
      {href && linkLabel && (
        <Link
          href={href}
          className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-accent hover:underline"
        >
          {linkLabel}
          <ArrowRight size={12} aria-hidden />
        </Link>
      )}
    </div>
  );
}

function PositionsModule() {
  return (
    <div className="flex h-full flex-col">
      <ModuleHeader
        label="Positions"
        count={POSITIONS.length}
        href="/activities#positions"
        linkLabel="All positions"
      />
      <ul className="panel flex flex-1 flex-col divide-y divide-border p-5">
        {recentPositions.map((position) => (
          <li key={position.id} className="py-4 first:pt-0 last:pb-0">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-semibold leading-snug text-foreground">
                {position.role}
              </p>
              <Badge tone={POSITION_TONE[position.type]} className="shrink-0">
                {position.type}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {position.organization.trim()}
            </p>
            <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">
              {position.dateRange}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WorkshopsModule() {
  return (
    <div className="flex h-full flex-col">
      <ModuleHeader
        label="Workshops & events"
        count={WORKSHOPS.length}
        href="/activities#workshops"
        linkLabel="All workshops"
      />
      <ul className="grid flex-1 gap-3 sm:grid-cols-3">
        {pickedWorkshops.map((workshop) => (
          <li key={workshop.id} className="flex">
            <Link
              href="/activities#workshops"
              className="panel panel-hover group flex w-full flex-col p-5"
            >
              <span className="flex flex-wrap gap-1.5">
                <Badge tone={WORKSHOP_TONE[workshop.type]}>
                  {workshop.type}
                </Badge>
                {workshop.role && <Badge>{workshop.role}</Badge>}
              </span>
              <span className="mt-3 block text-sm font-semibold leading-snug text-foreground transition-colors duration-200 group-hover:text-accent">
                {workshop.title}
              </span>
              <span className="mt-1 block font-mono text-xs text-muted-foreground">
                {workshop.date}
              </span>
              <span className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {workshop.topics.slice(0, 3).map((topic) => (
                  <span key={topic} className={TOPIC_CHIP}>
                    {topic}
                  </span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LearningModule() {
  return (
    <div className="flex h-full flex-col">
      <ModuleHeader label="Technical learning" />
      <div className="panel flex flex-1 flex-col p-5">
        <p className="text-sm font-semibold text-foreground">
          {CURRENT_FOCUS.headline}
        </p>
        <TechChips
          ids={CURRENT_FOCUS.techs}
          className="mt-3"
          label="Current focus"
        />
        {cloudDegree && (
          <div className="mt-4 flex items-start gap-2.5 border-t border-border pt-4">
            <GraduationCap
              size={16}
              aria-hidden
              className="mt-0.5 shrink-0 text-muted-foreground"
            />
            <div className="min-w-0">
              <p className="text-sm font-medium leading-snug text-foreground">
                {cloudDegree.title}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {cloudDegree.organisation.name}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                {cloudDegree.date}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function GalleryModule() {
  return (
    <div className="flex h-full flex-col">
      <ModuleHeader
        label="Gallery"
        count={GALLERY_ALBUMS.length}
        href="/activities#gallery"
        linkLabel="All albums"
      />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {albumStrip.map((album) => (
          <li key={album.id}>
            <Link
              href="/activities#gallery"
              className="panel-hover group block overflow-hidden rounded-md border border-border bg-surface"
            >
              <span className="relative block aspect-[4/3] overflow-hidden bg-surface-2">
                <NextImage
                  src={album.coverImage}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 50vw, 200px"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
                />
              </span>
              <span className="block truncate border-t border-border px-2.5 py-2 text-xs font-medium text-foreground">
                {album.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Rendered only when real certifications exist in the data file. */
function CertificationsModule() {
  return (
    <div className="flex h-full flex-col">
      <ModuleHeader label="Certifications" count={CERTIFICATIONS.length} />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <li key={cert.id} className="panel flex items-start gap-3 p-4">
            <Award
              size={16}
              aria-hidden
              className="mt-0.5 shrink-0 text-muted-foreground"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-foreground">
                {cert.title}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {cert.issuer}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                {cert.date}
              </p>
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-accent hover:underline"
                >
                  View credential
                  <ExternalLink size={12} aria-hidden />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Compact preview of the /activities page: four small modules on a 12-column
 * grid, two rows on desktop. Everything links into the full page.
 */
export default function ActivitiesPreview() {
  return (
    <Section
      id="activities"
      index="07"
      eyebrow="Activities"
      title="Community, workshops and competitions."
      lead="IEEE chapter work, hands-on workshops and a 24-hour global programming competition."
      aside={
        <Button
          variant="secondary"
          href="/activities"
          trailingIcon={<ArrowRight size={16} />}
        >
          All activities
        </Button>
      }
    >
      <RevealGroup className="grid gap-5 lg:grid-cols-12">
        <RevealItem className="lg:col-span-4">
          <PositionsModule />
        </RevealItem>
        <RevealItem className="lg:col-span-8">
          <WorkshopsModule />
        </RevealItem>
        <RevealItem className="lg:col-span-4">
          <LearningModule />
        </RevealItem>
        <RevealItem className="lg:col-span-8">
          <GalleryModule />
        </RevealItem>
        {CERTIFICATIONS.length > 0 && (
          <RevealItem className="lg:col-span-12">
            <CertificationsModule />
          </RevealItem>
        )}
      </RevealGroup>
    </Section>
  );
}
