# 02 · Home page

Status: done

**Request:** "Build the full home page from the attached design, from the header down to the footer, using only our design system components. Use placeholder data shaped like the store data in the wix headless kit skill, so we can switch to real Wix data later. Make it match the design on desktop and phone, then release it." (image: `wix-home.png`, 774×2032, in `~/Downloads/kix-assets/prompt-assets/`; a sneaker page used as the layout reference for the coffee store.)

## Goal

A shopper landing on `/` sees the Kix home from the design: header, a hero carousel, Shop by Category, New Arrivals, a promo banner carousel, Popular Right Now and the footer, all built from `src/components/ui/` and reading placeholder data from `src/data/mock.ts` in the storefront DTO shapes, so switching to Wix is a data swap. It matches the design at 1440px and stacks cleanly at 390px, and the user can open it on a shareable Wix preview URL.

## Out of scope

- The live release (the user picked a preview; live comes after the coffee catalog is seeded, in its own plan).
- Seeding or removing Wix products and categories; reading Wix data on the home page.
- Members Get More, the newsletter form and the social icons (hidden, see Decisions).
- Ratings (no reviews source), the account icon, Customize and Membership pages, a mobile menu panel.
- Redesigning shop, category and product pages (they only inherit the new header and footer).

## Decisions

- **Product: coffee** (answered). The design's sneaker names, photos and copy become coffee samples; `kix-catalog` (sneakers) is not used. Every image is the marked placeholder until real coffee photos exist.
- **Headline font: Barlow Condensed** (answered), from Google Fonts, weights 500/600/700. It becomes `--font-display` and applies to headings, nav links, buttons, badges and product names, as in both designs; body copy stays on the Helvetica stack. The design system page changes with it.
- **Members Get More and the newsletter: hidden** (answered) until a later plan wires a newsletter (Wix Forms) and the store's real policies exist, because AGENTS.md forbids invented promises.
- **Release: preview only** (answered): `npm run build` then `npm run preview`, a shareable URL that leaves the live site as it is. Live release waits for the coffee catalog.
- **Ratings: none** (default). The design shows stars under every card, but no reviews source exists; `ProductCard` already renders stars only with real data.
- **Header links (default):** wordmark, the top-level sample categories as links (`/category/<slug>`), and the shipped cart button (`CartButton`, opens the kit's `CartDrawer`). Customize and Membership and the account icon are left out until those pages exist, so the header has no dead links.
- **Footer (default):** wordmark, "© 2026 Kix. All rights reserved.", a Shop column (All coffee → `/shop`, each sample category). Support and Company columns, the newsletter and the social icons are left out: there are no such pages or accounts yet, and Lucide 1.x ships no brand icons.
- **"View All" links** go to `/shop` (all three sections). New Arrivals and Popular are, once wired, the Wix categories `new-arrivals` and `popular` (the same pattern as the old Kix catalog), read with `fetchProductsByCategory`.
- **Carousels (default):** manual, with prev/next arrows and dots; no autoplay (motion the visitor didn't ask for, and WCAG 2.2.2). Keyboard: arrows and dots are buttons; slides announce "Slide n of 4". Respect `prefers-reduced-motion` (no slide transition).
- **Shared chrome:** the header and footer are rebuilt in `SiteLayout.astro`, so `/shop`, `/category/*` and `/products/*` get them too. Until wiring, the header and footer read mock categories, not Wix (the live store still holds the sneaker demo categories).
- **Sizes:** the design is 774px wide (×1.86 to 1440), but at that scale its buttons would be 76px tall against the design system's 48px. Components keep their design system sizes; the page takes its layout proportions from the design (columns, widths, banner heights, spacing). Every value below marked *est.* is measured from the image.
- **Cache:** `/` stays in `routeRules` (maxAge 3600): its server render holds nothing linked to a visitor (the cart renders in `client:only` islands).

## Context

- Design: `wix-home.png` (above). Design system: plan 01 and `/design-system`.
- Files read: `AGENTS.md`, `prompts/01-design-system.md`, `src/styles/global.css`, `src/components/ui/*`, `src/layouts/SiteLayout.astro`, `src/pages/index.astro`, `src/data/mock.ts`, `src/wix/storefront/types.ts` (`ProductSummary`, `Category`), `astro.config.mjs` (`routeRules`), `package.json` (`preview` = `wix preview`).
- Skills: `wix-headless-kit` (storefront playbook: home rules, DTO contracts, cache rules, `CartButton`/`CartDrawer` mounts).
- Docs to re-read before building: Google Fonts CSS2 API <https://developers.google.com/fonts/docs/css2>; Astro 7 islands and `client:*` directives <https://docs.astro.build/en/reference/directives-reference/>; Wix CLI `preview` in `node_modules/@wix/cli/agents/instructions.md`.
- Builds on plan 01.

## Approach

**Data (`src/data/mock.ts`, all samples, coffee):**
- `sampleCategories: Category[]` — 5 categories shaped like the kit's `Category` (`id`, `slug`, `name`, `description`, `imageUrl: ""`, `parentId: null`, `index`, `productCount: null`, `breadcrumbs: []`): Espresso, Filter, Decaf, Single Origin, Blends.
- `sampleNewArrivals: ProductSummary[]` (3) and `samplePopular: ProductSummary[]` (4), Rupiah prices, one sale item with `compareAtPrice`, one "New" ribbon.
- `HomeSlide` type (page content, not a store DTO): `{ id, kicker, title, subtitle, cta: { label, href }, imageUrl, tile }`; `sampleHeroSlides` (4) and `samplePromoSlides` (4). Copy in the design's voice, for coffee, e.g. hero "New Release / Kix House Blend / Bold taste. Roasted for today. / Shop Now", promo "Limited Collection / Built for what's next / Origins, reimagined. / Explore".
- The existing `sampleNavLinks` / string `sampleCategories` used by `/design-system` move to the new shapes.

**New tokens (`global.css`, est.):** `--font-display` → `'Barlow Condensed', 'Helvetica Now Display', 'Helvetica Neue', Arial, sans-serif` with a Google Fonts `@import`; `--text-hero` 96px / line-height 0.95; `--text-kicker` 22px / 28px; `--color-tile-lavender` #DCDAF0; `--color-hero` #EFE3D8 and `--color-promo` #E3D3CE (the two banner backgrounds). Display font applied in `.btn`, `.nav-link`, `.badge`, `.product-card__name`, `.chip` and headings.

**New design system pieces (added to `src/components/ui/`, shown on `/design-system` too):**
- `IconButton` variant `round` (white circle, 52px est.) for carousel arrows.
- `CarouselDots` (Astro + React twin): 4 dots, active = ink, inactive = ink-disabled; `light` variant (white) for the promo banner.
- `CategoryTile` (Astro): pastel square tile, image or placeholder, label under, the whole tile a link.
- `SectionHeader` (Astro): condensed H2 left, "View All" link right.
- `ProductCard` layout `row`: name and price on one line (New Arrivals), the current stacked layout stays the default (Popular).
- `Carousel` (React island, `client:visible`): slides from props, prev/next + dots, `aria-roledescription="carousel"`, reduced-motion aware. Hero and promo use it with a `variant` (`hero`: dots bottom-left, arrows bottom-right; `promo`: light dots bottom-right, no arrows).
- `Footer` (Astro): wordmark, copyright, link columns.

**Page (`src/pages/index.astro`, 1440, est. from the design ×1.86):**

| section | layout |
|---|---|
| Header | 96px tall, 64px side padding; wordmark left, links after it (gap 40), cart right |
| Hero | inset 30px left/right, ~750px tall, `--color-hero`; text block left at 6% (kicker, hero title 2 lines, subtitle body-large, primary "Shop Now" button), image right ~55% width, dots bottom-left, arrows bottom-right |
| Shop by Category | container 1280, 80px top margin; `SectionHeader`; 5 tiles in a 5-column grid, gap 24, square, label under |
| New Arrivals | 3 `ProductCard layout="row"` in a 3-column grid, gap 48, image ratio 1.13 |
| Promo | inset 30px, ~540px tall, `--color-promo`; text left, image right, light dots bottom-right |
| Popular Right Now | 4 `ProductCard` stacked layout, 4 columns, gap 48, square images |
| Footer | top border, 64px padding; wordmark + copyright left, Shop column |

**Phone (390, derived by stacking):** header = wordmark + cart + menu icon; hero = image band on top (`max-h-[45vh]` equivalent through a layout class), text below, dots and arrows under the text; categories = a horizontal scroll-snap row of 140px tiles; New Arrivals = horizontal scroll-snap row of 260px cards; promo = image on top, text below; Popular = 2-column grid; footer = one column. All layout in `src/styles/site.css`.

No new secrets, events or Wix calls. One new font (approved in the question round).

## Steps

- [x] 1. Tokens + Barlow Condensed, display font on the primitives; `/design-system` still matches its sheet (check: `npm run check`, `npm run build`; screenshot `/design-system` at 1440).
- [x] 2. Mock data in the new shapes; `/design-system` updated to them (check: `npm run check`).
- [x] 3. New primitives: `IconButton round`, `CarouselDots`, `CategoryTile`, `SectionHeader`, `ProductCard layout="row"`, `Carousel`, `Footer`, each added to `/design-system` (check: `npm run check`; screenshot the new panel).
- [x] 4. `SiteLayout.astro` header and footer from the primitives (check: `/`, `/shop` and a product page answer 200 and show the new chrome).
- [x] 5. Home page sections and `site.css` layout (check: `npm run check`, `npm run build`).
- [x] 6. Compare with the design at 1440 and 390 (device emulation, scrolled so lazy parts load): list differences, fix, repeat (check: screenshots beside the design; no horizontal overflow).
- [x] 7. Carousel by keyboard and pointer: arrows, dots, Tab order, reduced motion (check: slide index changes; screenshot).
- [x] 8. `npm run build` then `npm run preview` (check: the preview URL answers 200 for `/`).

Each step is committed when its check passes.

## Files

- Create: `src/components/ui/{CarouselDots,CategoryTile,SectionHeader,Footer}.astro`, `src/components/ui/react/{Carousel,CarouselDots}.tsx`.
- Change: `src/styles/global.css`, `src/styles/site.css`, `src/components/ui/{IconButton,ProductCard,Header}.astro`, `src/components/ui/react/{IconButton,ProductCard}.tsx`, `src/data/mock.ts`, `src/layouts/SiteLayout.astro`, `src/pages/index.astro`, `src/pages/design-system.astro`, `prompts/README.md`.

## Acceptance criteria

- WHEN `/` opens at 1440px THE SITE SHALL show, in order, the header, hero carousel, Shop by Category (5 tiles), New Arrivals (3 cards), promo carousel, Popular Right Now (4 cards) and the footer, laid out as the design.
- WHEN `/` opens at 390px THE SITE SHALL stack every section with no horizontal page scroll, and the hero's title and "Shop Now" button sit in the first screen.
- WHEN a visitor presses a carousel arrow or dot THE SITE SHALL show that slide and update the dots and the slide announcement.
- WHEN the visitor prefers reduced motion THE SITE SHALL change slides without animation.
- WHEN a card or tile is clicked THE SITE SHALL go to its product or category URL.
- WHEN the page renders THE SITE SHALL show no stars, perks, newsletter or social icons, and no links to pages that don't exist.
- WHEN the home's mock data is swapped for `fetchProductsByCategory` / `fetchCategories` THE SITE SHALL need no change to the components (same DTO shapes).

## Verification

- `npm run check` and `npm run build` output.
- Screenshots of `/` at 1440px and 390px beside the design, the list of differences found and fixed, and which values were estimated.
- Carousel evidence: slide index before and after arrow, dot and keyboard presses.
- `scrollWidth === innerWidth` at both widths.
- The preview URL and its 200 for `/`.

## Risks and open questions

- Every image is a placeholder (coffee photos don't exist yet), so the page looks empty where the design has product shots.
- Product and category links 404 until the coffee catalog is seeded with these slugs.
- The new header and footer also change shop, category and product pages, which still show the sneaker demo data from Wix.
- Barlow Condensed is a close match, not the design's exact face; all sizes except tokens are estimates.
- `wix preview` backends stop after 3 days.
- No credits or money spent.

## Result

Built as planned: `/` shows header, hero carousel, Shop by Category, New Arrivals, promo carousel, Popular Right Now and footer from `src/components/ui/`, reading `src/data/mock.ts`. Preview: `wix preview` on 2026-12-14 (backends stop after 3 days); `/`, `/shop`, `/design-system` answered 200.

**Differed from the plan**
- Content width: `.page-container` is 85rem with 2.5rem padding, so content is the planned 1280 (at 80rem the padding ate 80px).
- Header is 120px tall (7.5rem, the design's 68px ×1.86), not 96; links start 204px after the wordmark from 1280px up, as in the design.
- Footer columns are fixed widths (21rem then 12rem) so the lone Shop column sits where the design's first column does.
- The phone menu button is hidden (`Header showMenu`, on only on `/design-system`) until a menu panel exists: no dead controls.
- Popular Right Now is a plain 2-column grid on phone, not part of the sideways scroll rows.
- `vite.optimizeDeps.include` lists the islands' browser deps (`lucide-react`, `@wix/ecom`, `@wix/redirects`, `@wix/sdk-context`).
- Carousel arrows use a functional state update so quick double clicks both count.

**Estimated from the image:** every layout size (banner heights, column widths, gaps, header height, nav offset, footer column width) is measured from the 774px design ×1.86. Category, product and banner images are marked placeholders.

**Lessons**
- Scroll-snap rows that bleed to the screen edge need `scroll-padding-inline` equal to their padding, or snapping pulls the first card to the screen edge.
- The dev server discovers browser deps mid-request and then serves 404s for the old hashes, so islands silently don't mount (the cart button vanished). Pre-bundle them in `optimizeDeps.include`; SSR deps still 500 once on first hit after a cache clear, then recover.
