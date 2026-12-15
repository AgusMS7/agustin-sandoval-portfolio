import type { LucideIcon, LucideProps } from "lucide-react";

type IconSize = 12 | 14 | 16 | 18 | 20 | 24;

type IconProps = Omit<LucideProps, "size" | "strokeWidth"> & {
  icon: LucideIcon;
  size?: IconSize;
  strokeWidth?: number;
};

export function Icon({
  icon: IconComponent,
  size = 16,
  strokeWidth = 1.5,
  ...props
}: IconProps) {
  return (
    <IconComponent
      aria-hidden="true"
      focusable="false"
      size={size}
      strokeWidth={strokeWidth}
      {...props}
    />
  );
}
