import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import Link from "next/link";

import { classNames } from "@/utility/classNames";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "ember";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "sweep bg-accent text-accent-foreground hover:bg-accent-strong hover:shadow-glow-accent",
  ember:
    "sweep bg-ember text-ember-foreground hover:brightness-110 hover:shadow-glow-ember",
  secondary:
    "border border-border-strong bg-surface text-foreground hover:border-foreground/40 hover:bg-surface-2",
  ghost: "text-muted-foreground hover:bg-surface-2 hover:text-foreground",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-3.5 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
    external?: boolean;
    download?: boolean | string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Button / link with shared styling. Internal hrefs use next/link; external
 * links and downloads use a plain anchor with safe rel attributes.
 */
const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const {
      variant = "primary",
      size = "md",
      icon,
      trailingIcon,
      className,
      children,
      ...rest
    } = props;

    const classes = classNames(base, variants[variant], sizes[size], className);

    const content = (
      <>
        {icon && (
          <span aria-hidden className="-ml-0.5 inline-flex shrink-0">
            {icon}
          </span>
        )}
        {children && <span className="relative z-[1]">{children}</span>}
        {trailingIcon && (
          <span
            aria-hidden
            className="-mr-0.5 inline-flex shrink-0 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5"
          >
            {trailingIcon}
          </span>
        )}
      </>
    );

    if ("href" in rest && typeof rest.href === "string") {
      const { href, external, download, ...anchorRest } = rest as ButtonAsLink;
      const isExternal = external ?? /^https?:\/\//.test(href);
      const isHash = href.startsWith("#") || href.startsWith("/#");

      if (isExternal || download || isHash) {
        return (
          <a
            ref={ref as Ref<HTMLAnchorElement>}
            href={href}
            className={classes}
            download={download}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            {...anchorRest}
          >
            {content}
          </a>
        );
      }

      return (
        <Link
          ref={ref as Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...anchorRest}
        >
          {content}
        </Link>
      );
    }

    const { type = "button", ...buttonRest } = rest as ButtonAsButton;
    return (
      <button
        ref={ref as Ref<HTMLButtonElement>}
        type={type}
        className={classes}
        {...buttonRest}
      >
        {content}
      </button>
    );
  },
);

export default Button;
