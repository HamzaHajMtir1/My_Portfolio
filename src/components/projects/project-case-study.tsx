import { Fragment, useEffect, useRef } from "react";

import { Dialog, Transition } from "@headlessui/react";
import { ArrowUpRight, Github, ShieldCheck, Workflow } from "lucide-react";

import ArchitectureDiagram from "@/components/diagrams/architecture-diagram";
import CaseStudyHeader from "@/components/projects/case-study-header";
import {
  CaseStudyList,
  CaseStudySection,
} from "@/components/projects/case-study-section";
import FlowLegend from "@/components/projects/flow-legend";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import TechIcon from "@/components/ui/tech-icon";
import type { Project } from "@/data/projects";
import { TECH } from "@/data/tech";
import { classNames } from "@/utility/classNames";

export interface ProjectCaseStudyProps {
  project: Project | null;
  open: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

const paragraph =
  "max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base";

/**
 * Case-study dialog. Sections render only when the data exists. The visual
 * rule holds inside too: blue in the diagram is runtime traffic, ember marks
 * the DevOps and security (delivery) lists.
 */
export default function ProjectCaseStudy({
  project,
  open,
  onClose,
  onPrev,
  onNext,
}: ProjectCaseStudyProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Left / right arrows step between projects while the dialog is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") onPrev?.();
      else if (event.key === "ArrowRight") onNext?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onPrev, onNext]);

  // A new project in the same dialog starts from the top.
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [project?.slug]);

  if (!project) return null;

  const {
    slug,
    tagline,
    description,
    stack,
    tags,
    highlights,
    links,
    architecture,
    caseStudy,
  } = project;
  const sid = (part: string) => `${slug}-${part}`;
  const hasStack = stack.length > 0 || (tags?.length ?? 0) > 0;
  const hasLinks = Boolean(links.source || links.live);
  const hasChallenges = (caseStudy?.challenges?.length ?? 0) > 0;
  const hasSolution = (caseStudy?.solution?.length ?? 0) > 0;
  const hasDetails = Boolean(
    caseStudy?.devops?.length ||
      caseStudy?.security?.length ||
      hasChallenges ||
      hasSolution ||
      caseStudy?.result,
  );

  return (
    <Transition show={open} as={Fragment} appear>
      <Dialog
        onClose={onClose}
        initialFocus={panelRef}
        className="relative z-[70]"
      >
        <Transition.Child
          as={Fragment}
          enter="motion-safe:transition-opacity motion-safe:duration-200 motion-safe:ease-out"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="motion-safe:transition-opacity motion-safe:duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div
            aria-hidden
            className="fixed inset-0 bg-background/70 backdrop-blur-sm"
          />
        </Transition.Child>

        <div className="fixed inset-0 flex items-center justify-center p-3 sm:p-6">
          <Transition.Child
            as="div"
            className="w-full max-w-4xl"
            enter="motion-safe:transition motion-safe:duration-200 motion-safe:ease-out"
            enterFrom="scale-[0.98] opacity-0"
            enterTo="scale-100 opacity-100"
            leave="motion-safe:transition motion-safe:duration-150 motion-safe:ease-in"
            leaveFrom="scale-100 opacity-100"
            leaveTo="scale-[0.98] opacity-0"
          >
            <Dialog.Panel
              ref={panelRef}
              tabIndex={-1}
              className="relative max-h-[90vh] w-full overflow-y-auto rounded-lg border border-border bg-background shadow-card outline-none"
            >
              <CaseStudyHeader
                project={project}
                onClose={onClose}
                onPrev={onPrev}
                onNext={onNext}
              />

              <div
                key={slug}
                className="space-y-10 px-6 py-6 motion-safe:animate-fade-in sm:px-8"
              >
                <CaseStudySection id={sid("overview")} label="Overview">
                  <Dialog.Description
                    as="p"
                    className="text-balance text-display-sm text-foreground"
                  >
                    {tagline}
                  </Dialog.Description>
                  <p className={classNames("mt-3", paragraph)}>{description}</p>
                  {caseStudy?.overview && (
                    <p className={classNames("mt-3", paragraph)}>
                      {caseStudy.overview}
                    </p>
                  )}
                </CaseStudySection>

                {highlights && highlights.length > 0 && (
                  <CaseStudySection id={sid("highlights")} label="Highlights">
                    <CaseStudyList items={highlights} marker="check" />
                  </CaseStudySection>
                )}

                {(architecture || caseStudy?.architecture) && (
                  <CaseStudySection
                    id={sid("architecture")}
                    label="Architecture"
                    aside={architecture ? <FlowLegend /> : undefined}
                  >
                    {architecture && (
                      <div className="rounded-md border border-border bg-surface p-4 sm:p-5">
                        <ArchitectureDiagram
                          graph={architecture}
                          breakpoint="sm"
                        />
                      </div>
                    )}
                    {caseStudy?.architecture && (
                      <p className={classNames("mt-4", paragraph)}>
                        {caseStudy.architecture}
                      </p>
                    )}
                  </CaseStudySection>
                )}

                {hasStack && (
                  <CaseStudySection id={sid("stack")} label="Tech stack">
                    <ul className="flex flex-wrap items-center gap-2">
                      {stack.map((id) => {
                        const tech = TECH[id];
                        return (
                          <li
                            key={id}
                            title={tech.blurb}
                            className="group inline-flex items-center gap-2 rounded-sm border border-border bg-surface-2 px-2.5 py-1.5 text-xs font-medium text-foreground"
                          >
                            <TechIcon id={id} size={14} />
                            {tech.name}
                          </li>
                        );
                      })}
                      {tags?.map((tag) => (
                        <Badge key={tag} as="li">
                          {tag}
                        </Badge>
                      ))}
                    </ul>
                  </CaseStudySection>
                )}

                {caseStudy?.devops && caseStudy.devops.length > 0 && (
                  <CaseStudySection
                    id={sid("devops")}
                    label="DevOps"
                    icon={<Workflow size={14} className="text-ember" />}
                  >
                    <CaseStudyList items={caseStudy.devops} marker="ember" />
                  </CaseStudySection>
                )}

                {caseStudy?.security && caseStudy.security.length > 0 && (
                  <CaseStudySection
                    id={sid("security")}
                    label="Security"
                    icon={<ShieldCheck size={14} className="text-ember" />}
                  >
                    <CaseStudyList items={caseStudy.security} marker="ember" />
                  </CaseStudySection>
                )}

                {(hasChallenges || hasSolution) && (
                  <div className="grid gap-10 sm:grid-cols-2">
                    {caseStudy?.challenges && hasChallenges && (
                      <CaseStudySection
                        id={sid("challenges")}
                        label="Challenges"
                      >
                        <CaseStudyList items={caseStudy.challenges} />
                      </CaseStudySection>
                    )}
                    {caseStudy?.solution && hasSolution && (
                      <CaseStudySection id={sid("solution")} label="Solution">
                        <CaseStudyList items={caseStudy.solution} />
                      </CaseStudySection>
                    )}
                  </div>
                )}

                {caseStudy?.result && (
                  <CaseStudySection id={sid("result")} label="Result">
                    <p className={paragraph}>{caseStudy.result}</p>
                  </CaseStudySection>
                )}

                <CaseStudySection id={sid("links")} label="Links">
                  {hasLinks ? (
                    <div className="flex flex-wrap gap-3">
                      {links.source && (
                        <Button
                          variant="secondary"
                          href={links.source}
                          external
                          icon={<Github size={16} />}
                        >
                          Source code
                        </Button>
                      )}
                      {links.live && (
                        <Button
                          href={links.live}
                          external
                          trailingIcon={<ArrowUpRight size={16} />}
                        >
                          Live demo
                        </Button>
                      )}
                    </div>
                  ) : (
                    <p className="font-mono text-xs text-subtle">
                      Links available on request.
                    </p>
                  )}
                </CaseStudySection>

                {!hasDetails && (
                  <p className="border-t border-border pt-5 font-mono text-[11px] text-subtle">
                    Case study fields are filled in as details are documented.
                  </p>
                )}
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
