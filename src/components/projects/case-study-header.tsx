import Image from "next/image";

import { Dialog } from "@headlessui/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import Badge from "@/components/ui/badge";
import { categoryLabel, type Project } from "@/data/projects";
import { classNames } from "@/utility/classNames";

export interface CaseStudyHeaderProps {
  project: Project;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

const iconButton =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded text-muted-foreground transition-colors duration-200 hover:bg-surface-2 hover:text-foreground";

/**
 * Sticky header of the case-study dialog: identity on the left, prev / next
 * (only when handlers are given) and close on the right. Must render inside
 * a headlessui `Dialog` because it owns `Dialog.Title`.
 */
export default function CaseStudyHeader({
  project,
  onClose,
  onPrev,
  onNext,
}: CaseStudyHeaderProps) {
  const { favicon, name, category, year } = project;
  return (
    <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-border bg-background/90 px-4 py-3 backdrop-blur sm:px-6 sm:py-4">
      {favicon && (
        <Image
          src={favicon}
          alt=""
          width={20}
          height={20}
          className="h-5 w-5 shrink-0 rounded-sm"
        />
      )}
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Dialog.Title
          as="h2"
          className="min-w-0 truncate text-lg font-semibold text-foreground"
        >
          {name}
        </Dialog.Title>
        <Badge className="hidden shrink-0 sm:inline-flex">
          {categoryLabel(category)}
        </Badge>
        {year && (
          <span className="hidden shrink-0 font-mono text-xs text-muted-foreground sm:inline">
            {year}
          </span>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-0.5">
        {onPrev && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous project"
            className={iconButton}
          >
            <ChevronLeft size={18} aria-hidden />
          </button>
        )}
        {onNext && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next project"
            className={iconButton}
          >
            <ChevronRight size={18} aria-hidden />
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className={classNames(iconButton, "ml-1")}
        >
          <X size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}
