import { Fragment } from "react";
import Image from "next/image";

import LifecycleTrack from "@/components/sections/lifecycle-track";
import Reveal from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import TechIcon from "@/components/ui/tech-icon";
import { CURRENT_FOCUS, JOURNEY, type JourneyItem } from "@/data/journey";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { TECH } from "@/data/tech";
import portrait from "@/public/images/hamza.png";
import flag from "@/public/images/tn.png";

const journey = (id: string): JourneyItem | undefined =>
  JOURNEY.find((item) => item.id === id);

/** "EPI - International …" → "EPI", "ISIMM | Higher …" → "ISIMM". */
const shortOrg = (name: string) => name.split(/\s[|-]\s/)[0].trim();
const startYear = (date: string) => date.match(/\d{4}/)?.[0];

interface Fact {
  label: string;
  value: string;
}

/** Compact facts derived from the journey data rather than typed again here. */
function buildFacts(): Fact[] {
  const facts: Fact[] = [];
  const cloud = journey("epi-cloud");
  const master = journey("isimm-master");
  const founder = journey("endlessbyte");

  if (cloud) {
    const year = startYear(cloud.date);
    facts.push({
      label: "Studying",
      value: `Cloud computing engineering · ${shortOrg(
        cloud.organisation.name,
      )}${year ? ` (${year}–)` : ""}`,
    });
  }
  if (master) {
    facts.push({
      label: "Also",
      value: `Master's in Data Science · ${shortOrg(master.organisation.name)}`,
    });
  }
  if (founder) {
    // The title carries the correct spelling ("… at EndlessByte").
    const company = founder.title.split(" at ")[1] ?? founder.organisation.name;
    const year = startYear(founder.date);
    facts.push({
      label: "Founder",
      value: year ? `${company} (${year}–)` : company,
    });
  }
  return facts;
}

const FACTS = buildFacts();
const LOCATION = siteMetadata.location.split(",").map((s) => s.trim());

function Portrait() {
  return (
    <figure className="relative overflow-hidden rounded-lg border border-border bg-surface">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 z-[1] h-[2px] bg-ember"
      />
      <div className="relative aspect-[4/5]">
        <Image
          src={portrait}
          alt={`Portrait of ${siteMetadata.author}`}
          fill
          sizes="(max-width: 1024px) 60vw, 360px"
          placeholder="blur"
          className="object-cover"
        />
      </div>
      <figcaption className="flex items-center gap-2.5 border-t border-border px-3.5 py-2.5 font-mono text-[11px] tracking-wide text-muted-foreground">
        <Image
          src={flag}
          alt="Tunisia"
          width={24}
          height={16}
          className="shrink-0 rounded-[2px]"
        />
        <span>{LOCATION.join(" · ")}</span>
      </figcaption>
    </figure>
  );
}

function Facts() {
  return (
    <dl className="mt-5 grid grid-cols-[max-content_1fr] gap-x-4 gap-y-2.5 font-mono text-xs leading-relaxed">
      {FACTS.map((fact) => (
        <Fragment key={fact.label}>
          <dt className="text-muted-foreground">{fact.label}</dt>
          <dd className="text-foreground">{fact.value}</dd>
        </Fragment>
      ))}
      {CURRENT_FOCUS.techs.length > 0 && (
        <>
          <dt className="text-muted-foreground">Focus</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 text-foreground">
              {CURRENT_FOCUS.techs.map((id) => (
                <li key={id} className="group inline-flex items-center gap-1.5">
                  <TechIcon id={id} size={14} />
                  {TECH[id].name}
                </li>
              ))}
            </ul>
          </dd>
        </>
      )}
    </dl>
  );
}

/** About section: portrait + facts on the left, the lifecycle track on the right. */
export default function Identity() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="Identity"
      title={
        <>
          Developer by mindset.
          <br />
          Engineer by curiosity.
        </>
      }
      lead="I combine full-stack development with cloud engineering and DevOps practices. I enjoy transforming ideas into production-ready applications and building the infrastructure required to run them reliably."
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="min-w-0 lg:col-span-4">
          <div className="mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:mx-0 lg:max-w-none">
            <Portrait />
            <Facts />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0 lg:col-span-8">
          <LifecycleTrack />
        </Reveal>
      </div>
    </Section>
  );
}
