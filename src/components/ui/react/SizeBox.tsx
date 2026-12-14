// React twin of ui/SizeBox.astro.
import type { ReactNode } from "react";
import { cx } from "./cx";

export default function SizeBox({ selected = false, disabled = false, onClick, className, children }: { selected?: boolean; disabled?: boolean; onClick?: () => void; className?: string; children: ReactNode }) {
  return <button type="button" onClick={onClick} disabled={disabled} className={cx("size-box", className)} aria-pressed={selected}>{children}</button>;
}
