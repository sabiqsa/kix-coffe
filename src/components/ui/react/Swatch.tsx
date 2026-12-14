// React twin of ui/Swatch.astro. `color` is product color data, passed inline.
import { cx } from "./cx";

export default function Swatch({ color, name, selected = false, onClick, className }: { color: string; name: string; selected?: boolean; onClick?: () => void; className?: string }) {
  return <button type="button" onClick={onClick} className={cx("swatch", className)} style={{ backgroundColor: color }} aria-label={name} aria-pressed={selected} />;
}
