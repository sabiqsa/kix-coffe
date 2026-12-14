// React twin of ui/IconButton.astro: same classes. `label` is the accessible name.
import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { cx } from "./cx";

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  icon: LucideIcon;
  label: string;
  variant?: "outline" | "filled" | "round";
  size?: "md" | "sm";
};

export default function IconButton({ icon: IconC, label, variant = "outline", size = "md", type = "button", className, ...rest }: Props) {
  return (
    <button type={type} aria-label={label} className={cx("icon-btn", variant === "filled" && "icon-btn--filled", variant === "round" && "icon-btn--round", size === "sm" && "icon-btn--sm", className)} {...rest}>
      <IconC size={size === "sm" ? 16 : 24} strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
