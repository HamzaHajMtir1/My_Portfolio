export interface NavLink {
  /** Matches the `data-section` id on the home page, or the route name. */
  id: string;
  label: string;
  href: string;
}

/** Primary navigation: story sections on the home page. */
export const NAV_LINKS: NavLink[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/#about" },
  { id: "stack", label: "Stack", href: "/#stack" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "activities", label: "Activities", href: "/#activities" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const CV_HREF = "/files/CV_HamzaHajMtir.pdf";
export const CV_FILENAME = "CV_HamzaHajMtir.pdf";

/** Ordered section ids on the home page, used by the section spine. */
export const HOME_SECTIONS: { id: string; label: string }[] = [
  { id: "home", label: "Hero" },
  { id: "about", label: "Identity" },
  { id: "stack", label: "Stack" },
  { id: "devops", label: "Pipeline" },
  { id: "cloud", label: "Architecture" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Journey" },
  { id: "activities", label: "Activities" },
  { id: "contact", label: "Contact" },
];

/** Secondary pages reachable from sections and the footer. */
export const PAGE_LINKS = {
  projects: "/projects",
  activities: "/activities",
};
