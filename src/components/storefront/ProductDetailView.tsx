import { useEffect, useState } from "react";
import { useProductDetail } from "../../hooks/storefront/useProductDetail";
import OptionPicker from "./OptionPicker";
import { imgAttrs } from "../../wix/media";
import type { ProductDetail } from "../../wix/storefront/types";

export default function ProductDetailView(props: { initial?: ProductDetail | null; slug?: string }) {
  const d = useProductDetail(props);
  const [picked, setPicked] = useState<string | null>(null);

  // A colour pick swaps the main photo; a thumbnail click after that wins until the next pick.
  useEffect(() => {
    if (d.imageUrl) setPicked(null);
  }, [d.imageUrl]);

  if (d.notFound) {
    return (
      <section className="px-5 py-24 md:px-10">
        <h1 className="font-display text-5xl uppercase">Not found</h1>
        <p className="mt-3 text-muted-foreground">This sneaker doesn't exist, or it's no longer in the store.</p>
        <a href="/shop" className="mt-6 inline-block rounded-control bg-primary px-6 py-3 font-semibold text-primary-foreground no-underline">Shop all sneakers</a>
      </section>
    );
  }
  if (!d.product && d.error) {
    return <p role="alert" className="px-5 py-24 text-destructive md:px-10">We couldn't load this sneaker. Please refresh the page.</p>;
  }
  if (!d.product) {
    return (
      <div className="grid animate-pulse gap-8 px-5 py-10 md:grid-cols-2 md:px-10" aria-busy="true">
        <div className="aspect-square bg-secondary" />
        <div className="space-y-4"><div className="h-12 w-2/3 bg-secondary" /><div className="h-6 w-1/4 bg-secondary" /></div>
      </div>
    );
  }

  const p = d.product;
  const gallery = p.gallery;
  const main = picked ?? d.imageUrl ?? gallery[0] ?? "";

  return (
    <article className="md:grid md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div className="bg-secondary md:sticky md:top-16 md:h-[calc(100vh-4rem)] md:self-start">
        <div className="flex h-full flex-col">
          <div className="flex max-h-[45vh] flex-1 items-center justify-center overflow-hidden md:max-h-none">
            {main ? (
              <img {...imgAttrs(main, "(min-width: 768px) 58vw, 100vw")} loading="eager" alt={p.name} className="h-full max-h-[45vh] w-full object-contain md:max-h-none" />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center font-display text-6xl uppercase text-muted-foreground/40">Kix</div>
            )}
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-2 overflow-x-auto p-3 md:p-5" role="list" aria-label="Product photos">
              {gallery.map((url, i) => (
                <button key={url} type="button" role="listitem" onClick={() => setPicked(url)}
                  aria-label={`Show photo ${i + 1}`} aria-pressed={url === main}
                  className={`h-16 w-16 shrink-0 overflow-hidden border-2 bg-background md:h-20 md:w-20 ${url === main ? "border-foreground" : "border-transparent"}`}>
                  <img {...imgAttrs(url, "80px")} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 py-8 md:px-10 md:py-12">
        {p.breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
            <ol className="flex flex-wrap gap-x-2">
              <li><a href="/" className="text-muted-foreground no-underline hover:underline">Home</a></li>
              {p.breadcrumbs.map((b) => (
                <li key={b.id} className="flex gap-x-2"><span aria-hidden="true">›</span><a href={`/category/${b.slug}`} className="text-muted-foreground no-underline hover:underline">{b.name}</a></li>
              ))}
              <li className="flex gap-x-2"><span aria-hidden="true">›</span><span className="text-foreground">{p.name}</span></li>
            </ol>
          </nav>
        )}
        {p.ribbons.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {p.ribbons.map((r) => (
              <span key={r} className="rounded-control bg-accent px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">{r}</span>
            ))}
          </div>
        )}
        <h1 className="font-display text-5xl uppercase leading-[0.95] md:text-6xl">{p.name}</h1>
        <div className="mt-4 flex flex-wrap items-baseline gap-x-3 text-2xl font-bold">
          <span>{d.price}</span>
          {d.compareAtPrice && (
            <span className="text-lg font-normal text-muted-foreground">Was <s>{d.compareAtPrice}</s></span>
          )}
          {d.pricePerUnit && <span className="text-base font-normal text-muted-foreground">{d.pricePerUnit}</span>}
        </div>
        {p.discountNames.length > 0 && <p className="mt-1 text-sm text-muted-foreground">{p.discountNames.join(" · ")}</p>}

        <div className="mt-8">
          <OptionPicker detail={d} showQuantity />
        </div>

        {p.descriptionHtml && (
          <div className="mt-10 max-w-prose space-y-3 border-t border-border pt-8 [&_strong]:font-bold" dangerouslySetInnerHTML={{ __html: p.descriptionHtml }} />
        )}
        {p.infoSections.length > 0 && (
          <div className="mt-8 border-t border-border">
            {p.infoSections.map((s) => (
              <details key={s.title} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-bold uppercase tracking-wider">
                  {s.title}
                  <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="pb-5 text-muted-foreground [&_p]:mb-2" dangerouslySetInnerHTML={{ __html: s.html }} />
              </details>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
