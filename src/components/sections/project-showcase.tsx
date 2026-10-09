import Link from "next/link";

import ProjectCard from "@/components/projects/project-card";
import ProjectCaseStudy from "@/components/projects/project-case-study";
import { useProjectDialog } from "@/components/projects/use-project-dialog";
import Container from "@/components/ui/container";
import Reveal, { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { PROJECTS, SELECTED_PROJECTS } from "@/data/projects";

/**
 * Selected projects grid, rendered by the home page directly after
 * <FeaturedProject />. It deliberately does NOT wrap itself in <Section>:
 * both blocks belong to the single "projects" anchor / data-section, so this
 * is a plain div + Container. FeaturedProject drops its bottom padding and
 * the padding here restores the section rhythm before the next section.
 */
export default function ProjectShowcase() {
  // Shares one dialog for the grid; prev / next cycle through every project.
  const dialog = useProjectDialog(PROJECTS);

  return (
    <div className="mt-10 pb-20 sm:pb-24 lg:pb-32">
      <Container>
        <Reveal className="flex items-center justify-between gap-4">
          <p className="eyebrow">Selected work</p>
          <Link
            href="/projects"
            className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
          >
            Browse all {PROJECTS.length} projects →
          </Link>
        </Reveal>

        <RevealGroup
          as="ul"
          className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SELECTED_PROJECTS.map((project) => (
            <RevealItem key={project.slug} as="li" className="flex">
              <ProjectCard project={project} onOpen={dialog.openProject} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>

      <ProjectCaseStudy
        project={dialog.current}
        open={dialog.open}
        onClose={dialog.close}
        onPrev={dialog.prev}
        onNext={dialog.next}
      />
    </div>
  );
}
