import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleAlert,
  type LucideIcon,
  type LucideProps,
  Newspaper,
  Search,
  SearchX,
  X,
} from "lucide-react";

const iconComponents = {
  alert: CircleAlert,
  arrowRight: ArrowRight,
  check: Check,
  external: ArrowUpRight,
  newspaper: Newspaper,
  search: Search,
  searchX: SearchX,
  x: X,
} satisfies Record<string, LucideIcon>;

export type IconType = keyof typeof iconComponents;

export interface IconProps extends LucideProps {
  type: IconType;
}

export function Icon({ type, size = 16, ...props }: IconProps) {
  const IconComponent = iconComponents[type];
  return <IconComponent size={size} {...props} />;
}
