import { type ElementType, type ReactNode } from "react";

import { classNames } from "@/utility/classNames";

export interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Wider measure for diagrams and full-width compositions. */
  wide?: boolean;
}

export default function Container({
  children,
  className,
  as: Tag = "div",
  wide = false,
}: ContainerProps) {
  return (
    <Tag
      className={classNames(
        "mx-auto w-full px-5 sm:px-8 lg:px-10",
        wide ? "max-w-[1360px]" : "max-w-site",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
