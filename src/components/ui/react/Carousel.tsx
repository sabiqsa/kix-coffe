// Home banner carousel (hero and promo): one slide at a time, prev/next arrows and dots, no
// autoplay. The server renders slide 1, so the banner shows before hydration. The fade is
// `motion-safe:` only, so reduced-motion visitors get an instant change.
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { HomeSlide } from "../../../data/mock";
import { imgAttrs } from "../../../wix/media";
import IconButton from "./IconButton";
import CarouselDots from "./CarouselDots";
import { cx } from "./cx";

type Props = {
  slides: HomeSlide[];
  variant?: "hero" | "promo";
  label: string;
  className?: string;
};

export default function Carousel({ slides, variant = "hero", label, className }: Props) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const wrap = (i: number) => ((i % count) + count) % count;
  // Steps read the latest index, so quick double clicks each count.
  const step = (by: number) => setIndex((i) => wrap(i + by));
  if (count === 0) return null;
  const slide = slides[index];
  const isHero = variant === "hero";

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className={cx("carousel", `carousel--${variant}`, isHero ? "bg-hero" : "bg-promo", className)}
    >
      <div
        key={slide.id}
        role="group"
        aria-roledescription="slide"
        aria-label={`${index + 1} of ${count}`}
        className="carousel__slide motion-safe:animate-fade-in"
      >
        <div className="carousel__text">
          <p className="font-display text-kicker font-semibold uppercase">{slide.kicker}</p>
          <h2 className="carousel__title font-display font-bold uppercase">{slide.title}</h2>
          <p className="text-subtitle text-ink">{slide.subtitle}</p>
          <a href={slide.cta.href} className="btn btn--primary carousel__cta">{slide.cta.label}</a>
        </div>
        <div className="carousel__media">
          {slide.imageUrl ? (
            <img {...imgAttrs(slide.imageUrl, "(min-width: 768px) 55vw, 100vw")} loading={index === 0 && isHero ? "eager" : "lazy"} alt="" />
          ) : (
            <span className="placeholder" data-placeholder>Banner photo</span>
          )}
        </div>
      </div>

      {count > 1 && (
        <div className="carousel__controls">
          <CarouselDots count={count} active={index} onSelect={(i) => setIndex(wrap(i))} variant={isHero ? "dark" : "light"} label={`${label} slides`} />
          {isHero && (
            <div className="flex gap-3">
              <IconButton icon={ArrowLeft} label="Previous slide" variant="round" onClick={() => step(-1)} />
              <IconButton icon={ArrowRight} label="Next slide" variant="round" onClick={() => step(1)} />
            </div>
          )}
        </div>
      )}
      <p className="sr-only" aria-live="polite">{`Slide ${index + 1} of ${count}: ${slide.title}`}</p>
    </section>
  );
}
