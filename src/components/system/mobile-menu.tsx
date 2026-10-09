import { useEffect } from "react";
import Link from "next/link";

import { Dialog } from "@headlessui/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, Github, Linkedin, Mail, X } from "lucide-react";

import Button from "@/components/ui/button";
import ThemeSwitch from "@/components/utility/theme-switch";
import { CV_FILENAME, CV_HREF, NAV_LINKS } from "@/data/navigation";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { EASE_OUT } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media-query";

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const ELSEWHERE = [
  { label: "GitHub", href: siteMetadata.github, icon: Github },
  { label: "LinkedIn", href: siteMetadata.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${siteMetadata.email}`, icon: Mail },
] as const;

const FADE = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

/**
 * Full-height panel sliding in from the right. Built on headlessui's Dialog
 * for the focus trap, Escape handling and body scroll lock; framer-motion
 * animates the panel (a plain fade when the user prefers reduced motion).
 * Navigation goes through next/link, which pushes on the router; the menu
 * closes on the same click.
 */
export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  // The menu only exists below lg; if the viewport grows past it, release
  // the focus trap and scroll lock instead of leaving them active.
  useEffect(() => {
    if (open && isDesktop) onClose();
  }, [open, isDesktop, onClose]);

  const panelMotion = reduced
    ? { ...FADE, transition: { duration: 0.2 } }
    : {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { duration: 0.4, ease: EASE_OUT },
      };

  return (
    <AnimatePresence>
      {open && (
        <Dialog
          static
          open={open}
          onClose={onClose}
          id="mobile-menu"
          className="relative z-[60] lg:hidden"
        >
          <motion.div
            aria-hidden
            className="fixed inset-0 bg-background/60 backdrop-blur-sm"
            {...FADE}
            transition={{ duration: 0.25 }}
          />

          <div className="fixed inset-y-0 right-0 flex w-full max-w-sm">
            <Dialog.Panel className="flex h-full w-full">
              <motion.div
                className="flex h-full w-full flex-col overflow-y-auto border-l border-border bg-background"
                {...panelMotion}
              >
                <div className="flex h-[var(--nav-height)] shrink-0 items-center justify-between pl-6 pr-3">
                  <Dialog.Title className="eyebrow">Menu</Dialog.Title>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close menu"
                    className="inline-flex h-11 w-11 items-center justify-center rounded text-muted-foreground transition-colors duration-200 hover:bg-surface-2 hover:text-foreground"
                  >
                    <X size={20} aria-hidden />
                  </button>
                </div>

                <nav aria-label="Primary" className="px-6 pt-2">
                  <ol className="flex flex-col">
                    {NAV_LINKS.map((link, index) => (
                      <li key={link.id} className="border-b border-border">
                        <Link
                          href={link.href}
                          onClick={onClose}
                          className="flex items-baseline gap-4 py-3 text-foreground transition-colors duration-200 hover:text-accent"
                        >
                          <span
                            aria-hidden
                            className="w-6 shrink-0 font-mono text-xs text-subtle"
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-2xl font-semibold tracking-tight">
                            {link.label}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="mt-auto px-6 pb-8 pt-10">
                  <div className="flex items-center gap-3">
                    <ThemeSwitch size="md" />
                    <Button
                      variant="secondary"
                      size="md"
                      href={CV_HREF}
                      download={CV_FILENAME}
                      icon={<Download size={16} aria-hidden />}
                      onClick={onClose}
                      className="flex-1"
                    >
                      Download CV
                    </Button>
                  </div>

                  <p className="eyebrow mt-10">Elsewhere</p>
                  <ul className="mt-3 flex flex-col">
                    {ELSEWHERE.map(({ label, href, icon: Icon }) => {
                      const external = href.startsWith("http");
                      return (
                        <li key={label}>
                          <a
                            href={href}
                            onClick={onClose}
                            {...(external
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                            className="inline-flex min-h-[44px] items-center gap-3 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
                          >
                            <Icon size={16} aria-hidden />
                            {label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </motion.div>
            </Dialog.Panel>
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
