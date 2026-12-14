// React twin of ui/Button.astro: same classes.
import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { cx } from "./cx";

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  icon?: LucideIcon;
  chevron?: boolean;
  children: ReactNode;
};

export default function Button({ variant = "primary", size = "md", icon: IconC, chevron = false, type = "button", className, children, ...rest }: Props) {
  return (
    <button type={type} className={cx("btn", `btn--${variant}`, size === "sm" && "btn--sm", className)} {...rest}>
      {IconC && <IconC size={24} strokeWidth={1.5} aria-hidden="true" />}
      {children}
      {chevron && <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" className="btn__chevron" />}
    </button>
  );
}
