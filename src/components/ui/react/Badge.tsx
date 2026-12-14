// React twin of ui/Badge.astro: same classes.
import type { ReactNode } from "react";
import { cx } from "./cx";

export type BadgeVariant = "brand" | "sale" | "sale-solid" | "info" | "neutral" | "success" | "warning";

export default function Badge({ variant = "brand", size = "md", className, children }: { variant?: BadgeVariant; size?: "md" | "sm"; className?: string; children: ReactNode }) {
  return <span className={cx("badge", `badge--${variant}`, size === "sm" && "badge--sm", className)}>{children}</span>;
}
