import { useShop } from "../../hooks/storefront/useShop";
import FilterPanel from "./FilterPanel";
import ProductCard from "./ProductCard";
import type { Category, ProductSummary } from "../../wix/storefront/types";

function byOrder(a: Category, b: Category) {
  return a.index - b.index || a.name.localeCompare(b.name);
}

const GRID = "grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3";

export default function ShopView(props: {
  initialProducts?: ProductSummary[];
  initialCategories?: Category[];
  initialCategoryId?: string | null;
}) {
  const shop = useShop(props);
  const { products, categories, activeCategoryId, loading, error, retry, hasActiveFilters, clearFilters, hasMore, loadMore, loadingMore } = shop;

  // Which category links to show: top level on /shop; on a category page its children, else its siblings.
  const scoped = props.initialCategoryId ?? null;
  const current = scoped ? categories.find((c) => c.id === scoped) : undefined;
  let links: Category[];
  if (!scoped) links = categories.filter((c) => c.parentId === null);
  else {
    const children = categories.filter((c) => c.parentId === scoped);
    links = children.length ? children : categories.filter((c) => c.parentId === (current?.parentId ?? null));
  }
  links = [...links].sort(byOrder);
  const allHref = scoped && current && links.some((c) => c.parentId === scoped) ? `/category/${current.slug}` : "/shop";
  const allActive = scoped ? links.every((c) => c.id !== activeCategoryId) : !activeCategoryId;

  let body;
  if (error && !products) {
    body = (
      <div role="alert" className="border border-border p-8">
        <p className="font-semibold">We couldn't load the sneakers right now.</p>
        <button type="button" onClick={retry} className="mt-4 rounded-control bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Try again</button>
      </div>
    );
  } else if (products === null) {
    body = (
      <div className={GRID} aria-busy="true" aria-label="Loading sneakers">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-square bg-secondary" />
            <div className="mt-3 h-4 w-3/4 bg-secondary" />
            <div className="mt-2 h-4 w-1/3 bg-secondary" />
          </div>
        ))}
      </div>
    );
  } else if (products.length === 0) {
    body = hasActiveFilters ? (
      <div className="border border-border p-8">
        <p className="font-semibold">No sneakers match these filters.</p>
        <button type="button" onClick={clearFilters} className="mt-4 rounded-control bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Clear filters</button>
      </div>
    ) : (
      <div className="border border-border p-8">
        <p className="font-semibold">Nothing here yet.</p>
        <p className="mt-1 text-muted-foreground">New pairs are on the way. Check back soon.</p>
      </div>
    );
  } else {
    body = (
      <>
        {error && <p role="alert" className="mb-4 text-destructive">{error}</p>}
        <div className={`${GRID} transition-opacity ${loading ? "opacity-50" : ""}`} aria-busy={loading}>
          {products.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        {hasMore && (
          <div className="mt-12 flex justify-center">
            <button type="button" onClick={loadMore} disabled={loadingMore} className="rounded-control border border-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider disabled:opacity-50">
              {loadingMore ? "Loading…" : "Load more"}
            </button>
          </div>
        )}
      </>
    );
  }

  return (
    <div>
      {links.length > 1 && (
        <nav aria-label="Categories" className="mb-8 flex flex-wrap gap-2">
          <a href={allHref} aria-current={allActive ? "page" : undefined}
            className={`rounded-control border px-4 py-2 text-sm font-semibold uppercase tracking-wider no-underline ${allActive ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:border-foreground"}`}>
            {scoped && allHref !== "/shop" ? `All ${current?.name ?? ""}` : "All"}
          </a>
          {links.map((c) => {
            const active = c.id === activeCategoryId;
            return (
              <a key={c.id} href={`/category/${c.slug}`} aria-current={active ? "page" : undefined}
                className={`rounded-control border px-4 py-2 text-sm font-semibold uppercase tracking-wider no-underline ${active ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:border-foreground"}`}>
                {c.name}
              </a>
            );
          })}
        </nav>
      )}
      <FilterPanel shop={shop}>{body}</FilterPanel>
    </div>
  );
}
