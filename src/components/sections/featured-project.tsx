import Image from "next/image";

import { ArrowRight, ArrowUpRight, BookOpen, Github } from "lucide-react";

import ArchitectureDiagram from "@/components/diagrams/architecture-diagram";
import FlowLegend from "@/components/projects/flow-legend";
import ProjectCaseStudy from "@/components/projects/project-case-study";
import { useProjectDialog } from "@/components/projects/use-project-dialog";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Reveal from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import StatusDot from "@/components/ui/status-dot";
import TechIcon from "@/components/ui/tech-icon";
import { categoryLabel, FEATURED_PROJECT, PROJECTS } from "@/data/projects";
import { TECH, type TechId } from "@/data/tech";

/** Delivery / platform tools worth calling out in the top bar. */
const DELIVERY_TECH: TechId[] = [
  "docker",
  "kubernetes",
  "terraform",
  "azure",
  "github-actions",
  "cicd",
  "devsecops",
];

/**
 * Home-page "Projects" section: the featured project in depth. ProjectShowcase
 * follows it on the page under the same anchor, so this Section drops its
 * bottom padding and the showcase carries the section's bottom rhythm.
 */
export default function FeaturedProject() {
  const project = FEATURED_PROJECT;
  // Deep links (/#slug) are answered by ProjectShowcase, which lists all
  // projects; this instance only syncs the hash while it is open.
  const dialog = useProjectDialog(PROJECTS, { deepLink: false });
  const badges = project.stack.filter((id) => DELIVERY_TECH.includes(id));

  return (
    <Section
      id="projects"
      index="05"
      eyebrow="Projects"
      title="Projects as engineering case studies."
      lead="Not just what was built, but how it was deployed, automated and secured. One project in depth, then the rest."
      aside={
        <Button
          variant="secondary"
          href="/projects"
          trailingIcon={<ArrowRight size={16} />}
        >
          All projects
        </Button>
      }
      className="pb-0 sm:pb-0 lg:pb-0"
    >
      <Reveal>
        <article
          aria-labelledby="featured-project-title"
          className="overflow-hidden rounded-lg border border-border bg-surface"
        >
          <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-3">
            <p className="eyebrow flex items-center gap-2.5">
              <StatusDot tone="accent" pulse />
              Featured · {categoryLabel(project.category)}
            </p>
            {badges.length > 0 && (
              <ul className="hidden flex-wrap items-center justify-end gap-1.5 sm:flex">
                {badges.map((id) => (
                  <Badge
                    key={id}
                    as="li"
                    tone={id === "azure" ? "accent" : "ember"}
                  >
                    {TECH[id].name}
                  </Badge>
                ))}
              </ul>
            )}
          </div>

          <div className="grid lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-center gap-3">
                {project.favicon && (
                  <Image
                    src={project.favicon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0 rounded-sm"
                  />
                )}
                <h3
                  id="featured-project-title"
                  className="text-display-md text-foreground"
                >
                  {project.name}
                </h3>
              </div>
              <p className="mt-3 text-base text-muted-foreground">
                {project.tagline}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.description}
              </p>

              <p className="eyebrow mt-8">Stack</p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Stack">
                {project.stack.map((id) => (
                  <li
                    key={id}
                    title={TECH[id].blurb}
                    className="group inline-flex items-center gap-2 rounded-sm border border-border bg-surface-2 px-2.5 py-1.5 text-xs font-medium text-foreground"
                  >
                    <TechIcon id={id} size={14} />
                    {TECH[id].name}
                  </li>
                ))}
              </ul>
              {project.tags && project.tags.length > 0 && (
                <ul
                  className="mt-2 flex flex-wrap gap-1.5"
                  aria-label="Also uses"
                >
                  {project.tags.map((tag) => (
                    <Badge key={tag} as="li">
                      {tag}
                    </Badge>
                  ))}
                </ul>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  icon={<BookOpen size={16} />}
                  onClick={() => dialog.openProject(project.slug)}
                >
                  Open case study
                </Button>
                {project.links.source && (
                  <Button
                    variant="secondary"
                    href={project.links.source}
                    external
                    icon={<Github size={16} />}
                  >
                    Source
                  </Button>
                )}
                {project.links.live && (
                  <Button
                    variant="ghost"
                    href={project.links.live}
                    external
                    trailingIcon={<ArrowUpRight size={16} />}
                  >
                    Live
                  </Button>
                )}
              </div>
            </div>

            <div className="border-t border-border p-4 sm:p-6 lg:col-span-7 lg:border-l lg:border-t-0">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow">Architecture</p>
                <FlowLegend />
              </div>
              {project.architecture && (
                <div className="mt-4">
                  <ArchitectureDiagram
                    graph={project.architecture}
                    scale="md"
                    breakpoint="sm"
                  />
                </div>
              )}
              <div className="group relative mt-6 aspect-[16/9] overflow-hidden rounded-md border border-border bg-surface-2">
                <Image
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </article>
      </Reveal>

      <ProjectCaseStudy
        project={dialog.current}
        open={dialog.open}
        onClose={dialog.close}
        onPrev={dialog.prev}
        onNext={dialog.next}
      />
    </Section>
  );
}
