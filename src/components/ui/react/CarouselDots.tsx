// React twin of ui/CarouselDots.astro, interactive.
import { cx } from "./cx";

type Props = { count: number; active: number; onSelect: (i: number) => void; variant?: "dark" | "light"; label?: string; className?: string };

export default function CarouselDots({ count, active, onSelect, variant = "dark", label = "Slides", className }: Props) {
  return (
    <div className={cx("dots", variant === "light" && "dots--light", className)} role="group" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" className="dots__dot" aria-label={`Go to slide ${i + 1}`} aria-current={i === active ? "true" : undefined} onClick={() => onSelect(i)} />
      ))}
    </div>
  );
}
