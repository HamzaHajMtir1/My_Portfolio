import type { TechId } from "@/data/tech";

export type JourneyKind = "education" | "experience" | "goal";

export interface JourneyItem {
  id: string;
  kind: JourneyKind;
  /** Story phase used as the timeline label. */
  phase:
    | "Learning"
    | "Projects"
    | "Professional experience"
    | "Cloud & DevOps"
    | "Now";
  title: string;
  organisation: { name: string; href?: string };
  date: string;
  location?: string;
  description?: string;
  techs?: TechId[];
  current?: boolean;
}

/**
 * Experience and education, newest first. Text is kept as written in the
 * original CV data; only the grouping into story phases is new.
 */
export const JOURNEY: JourneyItem[] = [
  {
    id: "epi-cloud",
    kind: "education",
    phase: "Cloud & DevOps",
    title: "Engineering degree specializing in cloud computing",
    organisation: {
      name: "EPI - International Multidisciplinary School",
      href: "https://www.episup.com/fr/epi-digital-school-0",
    },
    date: "2025 - Present",
    location: "Sousse - Tunisie",
    techs: ["azure", "kubernetes", "terraform", "docker"],
    current: true,
  },
  {
    id: "isimm-master",
    kind: "education",
    phase: "Learning",
    title: "Master's degree in Data Science",
    organisation: {
      name: "ISIMM | Higher Institute of Informatics and Mathematics of Monastir",
      href: "http://www.isimm.rnu.tn/public/",
    },
    date: "2024 - Present",
    location: "Monastir - Tunisie",
    current: true,
  },
  {
    id: "sindibad-pfe",
    kind: "experience",
    phase: "Professional experience",
    title: "PFE internship",
    organisation: {
      name: "Sindibad Group",
      href: "https://sindibadgroup.com/",
    },
    date: "Feb 2024 - May 2024",
    location: "Sousse - Tunisie",
    description:
      "Develop a digitalization platform for the call for tenders process",
  },
  {
    id: "endlessbyte",
    kind: "experience",
    phase: "Projects",
    title: "Founder / Web Developer at EndlessByte",
    organisation: { name: "EndlessByte" },
    date: "June 2023 - Present",
    location: "Remote",
    description:
      "Endless Byte is a specialized web and mobile development team dedicated to turning your ideas into online solutions.",
    current: true,
  },
  {
    id: "bridge4talents",
    kind: "experience",
    phase: "Professional experience",
    title: "Summer internship",
    organisation: {
      name: "Bridge 4 Talents",
      href: "https://bridge4talents.ca/",
    },
    date: "June 2023 - July 2023",
    location: "Teboulba, Tunisie",
    description: "Develop a Directory of clinics in Canada, Quebec",
  },
  {
    id: "isimm-bachelor",
    kind: "education",
    phase: "Learning",
    title: "Bachelor in Software Engineering and Information System",
    organisation: {
      name: "ISIMM | Higher Institute of Informatics and Mathematics of Monastir",
      href: "http://www.isimm.rnu.tn/public/",
    },
    date: "2021 - 2024",
    location: "Monastir - Tunisie",
  },
  {
    id: "bac",
    kind: "education",
    phase: "Learning",
    title: "Baccalaureate in Computer Science",
    organisation: { name: "Bekalta Secondary School" },
    date: "2020-2021",
    location: "Bekalta - Monastir - Tunisie",
  },
];

/** Where the journey is heading. Derived from the current positioning, not a claim of completed work. */
export const CURRENT_FOCUS = {
  title: "Now",
  headline: "Cloud engineering, end to end",
  description:
    "Going deeper on Kubernetes, Terraform and Azure while keeping full-stack delivery sharp: building applications and the infrastructure, pipelines and security gates that run them.",
  techs: ["kubernetes", "terraform", "azure", "devsecops"] as TechId[],
};
