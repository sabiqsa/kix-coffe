// React twin of ui/StarRating.astro. Render only with a real rating: never invented (AGENTS.md).
import { Star, StarHalf } from "lucide-react";
import { cx } from "./cx";

export default function StarRating({ value, size = 16, className }: { value: number; size?: number; className?: string }) {
  const rounded = Math.round(Math.max(0, Math.min(5, value)) * 2) / 2;
  return (
    <span className={cx("stars", className)} role="img" aria-label={`Rated ${rounded} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => {
        if (rounded >= i + 1) return <Star key={i} size={size} strokeWidth={1.5} className="fill-current" aria-hidden="true" />;
        if (rounded >= i + 0.5)
          return (
            <span key={i} className="relative inline-flex">
              <Star size={size} strokeWidth={1.5} className="stars__empty fill-current" aria-hidden="true" />
              <StarHalf size={size} strokeWidth={1.5} className="absolute inset-0 fill-current" aria-hidden="true" />
            </span>
          );
        return <Star key={i} size={size} strokeWidth={1.5} className="stars__empty fill-current" aria-hidden="true" />;
      })}
    </span>
  );
}
