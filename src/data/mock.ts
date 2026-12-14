// Sample data for pages not yet wired to Wix (AGENTS.md "Mock data"). Shaped exactly like the
// storefront DTOs (src/wix/storefront/types.ts), so wiring a page is a swap, not a rewrite.
// Prices are formatted in Rupiah because the site currency is IDR. Every value here is a sample.
import type { Category, ProductSummary } from "../wix/storefront/types";

function sample(p: Partial<ProductSummary> & Pick<ProductSummary, "id" | "slug" | "name" | "price">): ProductSummary {
  return {
    maxPrice: p.price,
    fromPrice: false,
    compareAtPrice: null,
    discountNames: [],
    pricePerUnit: null,
    ribbon: p.ribbons?.[0] ?? null,
    ribbons: [],
    minPriceVariantId: null,
    availability: "IN_STOCK",
    preorder: false,
    hasSubscriptions: false,
    imageUrl: "",
    hoverImageUrl: "",
    optionsSummary: "",
    swatches: [],
    quickAddable: false,
    ...p,
  };
}

export const sampleProducts: ProductSummary[] = [
  sample({ id: "sample-house-blend", slug: "kix-house-blend", name: "Kix House Blend", price: "Rp185.000", optionsSummary: "4 sizes · 4 grinds" }),
  sample({ id: "sample-espresso-roast", slug: "kix-espresso-roast", name: "Kix Espresso Roast", price: "Rp165.000", optionsSummary: "4 sizes · 4 grinds" }),
  sample({ id: "sample-single-origin", slug: "kix-single-origin-gayo", name: "Kix Single Origin Gayo", price: "Rp210.000", ribbons: ["New"], ribbon: "New" }),
  sample({ id: "sample-cold-brew", slug: "kix-cold-brew-blend", name: "Kix Cold Brew Blend", price: "Rp155.000", compareAtPrice: "Rp185.000", ribbons: ["16% off"], ribbon: "16% off" }),
];

export const sampleNavLinks = [
  { label: "Coffee", href: "#", active: true },
  { label: "Equipment", href: "#" },
  { label: "Customize", href: "#" },
  { label: "Membership", href: "#" },
];

function category(index: number, name: string, description: string): Category {
  const slug = name.toLowerCase().replace(/\s+/g, "-");
  return { id: `sample-cat-${slug}`, slug, name, description, imageUrl: "", parentId: null, index, productCount: null, breadcrumbs: [] };
}

/** Top-level coffee categories (Category DTOs). Once wired: fetchCategories(). */
export const sampleCategories: Category[] = [
  category(0, "Espresso", "Dark, syrupy roasts made for the machine."),
  category(1, "Filter", "Bright, clean roasts for pour-over and drip."),
  category(2, "Decaf", "All the taste, none of the buzz."),
  category(3, "Single Origin", "One farm, one harvest, one story."),
  category(4, "Blends", "Balanced house blends for every day."),
];

/** New Arrivals (ProductSummary DTOs). Once wired: the `new-arrivals` category via fetchProductsByCategory. */
export const sampleNewArrivals: ProductSummary[] = [
  sample({ id: "sample-house-blend", slug: "kix-house-blend", name: "Kix House Blend", price: "Rp185.000", ribbons: ["New"], ribbon: "New" }),
  sample({ id: "sample-gayo-natural", slug: "kix-gayo-natural", name: "Kix Gayo Natural", price: "Rp210.000" }),
  sample({ id: "sample-night-roast", slug: "kix-night-roast", name: "Kix Night Roast", price: "Rp195.000" }),
];

/** Popular Right Now (ProductSummary DTOs). Once wired: the `popular` category via fetchProductsByCategory. */
export const samplePopular: ProductSummary[] = [
  sample({ id: "sample-espresso-roast", slug: "kix-espresso-roast", name: "Kix Espresso Roast", price: "Rp165.000" }),
  sample({ id: "sample-cold-brew", slug: "kix-cold-brew-blend", name: "Kix Cold Brew Blend", price: "Rp155.000", compareAtPrice: "Rp185.000", ribbons: ["16% off"], ribbon: "16% off" }),
  sample({ id: "sample-kintamani", slug: "kix-kintamani-honey", name: "Kix Kintamani Honey", price: "Rp225.000" }),
  sample({ id: "sample-decaf", slug: "kix-swiss-water-decaf", name: "Kix Swiss Water Decaf", price: "Rp175.000" }),
];

/** A home banner slide: page content, not a store DTO. */
export interface HomeSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  cta: { label: string; href: string };
  /** https URL of the slide's photo; "" shows the marked placeholder. */
  imageUrl: string;
}

export const sampleHeroSlides: HomeSlide[] = [
  { id: "hero-1", kicker: "New Release", title: "Kix House Blend", subtitle: "Bold taste. Roasted for today.", cta: { label: "Shop Now", href: "/products/kix-house-blend" }, imageUrl: "" },
  { id: "hero-2", kicker: "Single Origin", title: "Gayo Natural", subtitle: "Sweet fruit from the Aceh highlands.", cta: { label: "Shop Now", href: "/products/kix-gayo-natural" }, imageUrl: "" },
  { id: "hero-3", kicker: "Espresso", title: "Kix Espresso Roast", subtitle: "Thick crema. Dark chocolate finish.", cta: { label: "Shop Now", href: "/products/kix-espresso-roast" }, imageUrl: "" },
  { id: "hero-4", kicker: "Cold Brew", title: "Cold Brew Blend", subtitle: "Steep overnight. Pour over ice.", cta: { label: "Shop Now", href: "/products/kix-cold-brew-blend" }, imageUrl: "" },
];

export const samplePromoSlides: HomeSlide[] = [
  { id: "promo-1", kicker: "Limited Collection", title: "Built for what's next", subtitle: "Origins, reimagined.", cta: { label: "Explore", href: "/shop" }, imageUrl: "" },
  { id: "promo-2", kicker: "Customize", title: "Make the bag yours", subtitle: "Pick the colors. Keep the code.", cta: { label: "Explore", href: "/shop" }, imageUrl: "" },
  { id: "promo-3", kicker: "Filter", title: "Brew it bright", subtitle: "Light roasts for slow mornings.", cta: { label: "Explore", href: "/category/filter" }, imageUrl: "" },
  { id: "promo-4", kicker: "Espresso", title: "Pull it dark", subtitle: "Roasts made for the machine.", cta: { label: "Explore", href: "/category/espresso" }, imageUrl: "" },
];

export const sampleSizes = ["100 g", "250 g", "500 g", "1 kg"];
export const sampleGrinds = ["Whole bean", "Espresso", "Filter", "French press"];

/** Bag color presets (product color data, not UI styling). */
export const sampleBagColors = [
  { name: "Cream", hex: "#ffffff" },
  { name: "Black", hex: "#111111" },
  { name: "Red", hex: "#e10600" },
  { name: "Navy", hex: "#1f2f5c" },
  { name: "Olive", hex: "#3b4a1e" },
];

export const sampleViews = ["Front", "Back", "Side", "Top", "Bottom", "3D View"];
