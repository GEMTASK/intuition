import { type LucideIcon } from "lucide-react";

import type { Color } from "../../types";

import iconStyles from "./Icon.module.css";
import textColorStyles from "../../styles/textColor.module.scss";

function Icon({
  light,
  icon: Component,
  color = "text",
  size,
  bleed,
  className,
  ...props
}: {
  light?: boolean;
  icon: LucideIcon;
  color?: Color;
  size?: React.ComponentProps<LucideIcon>["size"];
  bleed?: boolean;
} & React.ComponentProps<LucideIcon>) {
  const iconClassName = [
    iconStyles.Icon,
    color && textColorStyles[color],
    light && iconStyles.light,
    bleed && iconStyles.bleed,
    className,
  ]
    .filter((className) => className)
    .join(" ");

  return <Component size={size} className={iconClassName} {...props} />;
}

export default Icon;
