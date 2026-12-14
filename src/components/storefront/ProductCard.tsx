import QuickAdd from "./QuickAdd";
import { imgAttrs } from "../../wix/media";
import type { ProductSummary } from "../../wix/storefront/types";

function Price({ p }: { p: ProductSummary }) {
  if (p.fromPrice) return <span>From {p.price}</span>;
  if (p.price !== p.maxPrice) return <span>{p.price} – {p.maxPrice}</span>;
  return (
    <span className="flex flex-wrap items-baseline gap-x-2">
      <span>{p.price}</span>
      {p.compareAtPrice && (
        <span className="text-sm font-normal text-muted-foreground">
          <span className="sr-only">Was </span>
          <s>{p.compareAtPrice}</s>
        </span>
      )}
    </span>
  );
}

export default function ProductCard({ p, sizes = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" }: { p: ProductSummary; sizes?: string }) {
  const img = imgAttrs(p.imageUrl, sizes);
  const hover = p.hoverImageUrl ? imgAttrs(p.hoverImageUrl, sizes) : null;
  return (
    <div className="group relative flex h-full flex-col">
      <a href={`/products/${p.slug}`} className="flex flex-col text-foreground no-underline">
        <div className="relative aspect-square overflow-hidden bg-secondary">
          {p.imageUrl ? (
            <>
              <img {...img} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              {hover && (
                <img {...hover} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              )}
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center font-display text-4xl uppercase text-muted-foreground/40">Kix</div>
          )}
          {p.ribbons.length > 0 && (
            <div className="absolute left-0 top-3 flex flex-col items-start gap-1">
              {p.ribbons.map((r) => (
                <span key={r} className="rounded-control bg-accent px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">{r}</span>
              ))}
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-1 pt-3">
          <h3 className="min-w-0 break-words text-base font-bold uppercase tracking-wide">{p.name}</h3>
          <div className="font-semibold"><Price p={p} /></div>
          {p.discountNames.length > 0 && <p className="text-sm text-muted-foreground">{p.discountNames.join(" · ")}</p>}
          {p.pricePerUnit && <p className="text-sm text-muted-foreground">{p.pricePerUnit}</p>}
        </div>
      </a>
      {p.swatches.length > 0 ? (
        <div className="flex items-center gap-1.5 pt-2" aria-label={`${p.swatches.length} colors`}>
          {p.swatches.map((c, i) => (
            <span key={`${c}-${i}`} className="h-3.5 w-3.5 rounded-full border border-border" style={{ backgroundColor: c }} />
          ))}
        </div>
      ) : p.optionsSummary ? (
        <p className="pt-2 text-sm text-muted-foreground">{p.optionsSummary}</p>
      ) : null}
      <QuickAdd product={p} />
    </div>
  );
}
