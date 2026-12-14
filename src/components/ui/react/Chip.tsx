// React twin of ui/Chip.astro: same classes. With href a link, else a toggle button.
import type { ReactNode } from "react";
import { cx } from "./cx";

type Props = { href?: string; active?: boolean; onClick?: () => void; className?: string; children: ReactNode };

export default function Chip({ href, active = false, onClick, className, children }: Props) {
  if (href) return <a href={href} className={cx("chip", className)} aria-current={active ? "page" : undefined}>{children}</a>;
  return <button type="button" onClick={onClick} className={cx("chip", className)} aria-pressed={active}>{children}</button>;
}
