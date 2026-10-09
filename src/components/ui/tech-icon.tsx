import { TECH, type TechId } from "@/data/tech";
import { classNames } from "@/utility/classNames";

export interface TechIconProps {
  id: TechId;
  /** Pixel size. */
  size?: number;
  className?: string;
  /**
   * Logos are shown desaturated by default so the palette stays calm; a
   * parent with the `group` class restores color on hover. Pass `color` to
   * always show brand colors.
   */
  color?: boolean;
  title?: string;
}

/** Renders a technology icon from the registry with consistent sizing. */
export default function TechIcon({
  id,
  size = 18,
  className,
  color = false,
  title,
}: TechIconProps) {
  const tech = TECH[id];
  if (!tech) return null;
  const Icon = tech.icon;
  const isLogo = tech.kind === "logo";
  return (
    <Icon
      width={size}
      height={size}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      aria-label={title}
      className={classNames(
        "shrink-0",
        isLogo &&
          !color &&
          "opacity-80 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0 group-data-[active=true]:opacity-100 group-data-[active=true]:grayscale-0",
        className,
      )}
    />
  );
}
