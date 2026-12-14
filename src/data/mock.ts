// Sample data for pages not yet wired to Wix (AGENTS.md "Mock data"). Shaped exactly like the
// storefront DTOs (src/wix/storefront/types.ts), so wiring a page is a swap, not a rewrite.
// Prices are formatted in Rupiah because the site currency is IDR. Every value here is a sample.
import type { ProductSummary } from "../wix/storefront/types";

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

export const sampleCategories = ["All", "Espresso", "Filter", "Decaf", "Single Origin", "Blends"];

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
