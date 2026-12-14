// React twin of ui/ProductCard.astro: same classes and structure. Stars only with a real rating.
import { ShoppingBag } from "lucide-react";
import type { ProductSummary } from "../../../wix/storefront/types";
import { imgAttrs } from "../../../wix/media";
import Badge from "./Badge";
import StarRating from "./StarRating";
import { cx } from "./cx";

type Props = { product: ProductSummary; tile?: "cream" | "mint" | "peach" | "pink" | "lavender"; imageSrc?: string; rating?: number; layout?: "stack" | "row"; className?: string };

export default function ProductCard({ product: p, tile = "cream", imageSrc, rating, layout = "stack", className }: Props) {
  const href = `/products/${p.slug}`;
  const onSale = !p.fromPrice && p.price === p.maxPrice && !!p.compareAtPrice;
  const ribbon = p.ribbons[0];
  const badgeVariant = ribbon && /%|off|sale/i.test(ribbon) ? "sale-solid" : "brand";
  return (
    <div className={cx("product-card", layout === "row" && "product-card--row", className)}>
      <div className={cx("product-card__media", `tile--${tile}`)}>
        <a href={href} tabIndex={-1} aria-hidden="true" className="block h-full">
          {imageSrc ? (
            <img src={imageSrc} alt="" loading="lazy" />
          ) : p.imageUrl ? (
            <img {...imgAttrs(p.imageUrl, "(min-width: 1024px) 25vw, 50vw")} alt="" />
          ) : (
            <span className="placeholder" data-placeholder>Product photo</span>
          )}
        </a>
        {ribbon && <Badge variant={badgeVariant} size="sm" className="product-card__badge">{ribbon}</Badge>}
        <a href={href} aria-label={`View ${p.name}`} className="icon-btn icon-btn--filled icon-btn--sm product-card__bag">
          <ShoppingBag size={16} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
      <a href={href} className="product-card__link">
        <span className="product-card__name">{p.name}</span>
        <span className={cx("product-card__price", onSale && "product-card__price--sale")}>
          {p.fromPrice ? `From ${p.price}` : p.price !== p.maxPrice ? `${p.price} – ${p.maxPrice}` : p.price}
          {onSale && <span className="product-card__was"><span className="sr-only">Was </span>{p.compareAtPrice}</span>}
        </span>
      </a>
      {typeof rating === "number" && <StarRating value={rating} className="mt-2" />}
    </div>
  );
}
