# 01 · Design system

Status: done

**Request:** "build as design system exactly as shown in the attached image" (image: the Kix design system sheet: Brand Colors, Typography, Buttons, Input Fields, Navigation, Product Card Variations, Thumbnails, Selectors, Badges, Icons).

## Goal

The site has one design system that matches the attached sheet: tokens in `src/styles/global.css` (Tailwind v4), UI primitives in `src/components/ui/` (Astro, with React twins that use the same classes), and a `/design-system` page that shows every primitive and state from the sheet, so every later page is composed from these parts. The kit's shipped cart, filter and option components pick up the new look through token aliases.

## Out of scope

- Redesigning home, shop, category or product pages. They only get the minimum edits to keep building on the new tokens; each is redesigned in its own plan from its own design.
- The coffee catalog, removing the sneaker demo products, seeding, and releasing.
- Reviews and ratings data, wishlist, save-design and share behavior. The buttons exist as primitives without actions.
- 3D viewer (the "3D View" thumbnail is a visual state only).

## Decisions

- **Tailwind v4** (installed 4.3.3): tokens in the `@theme` block, primitive styles as classes in `@layer components` in `global.css`, so Astro primitives and their React twins share one class list. Answered by the user.
- **Font: system Helvetica** (`"Helvetica Now Display", "Helvetica Now Text", "Helvetica Neue", Helvetica, Arial, sans-serif`), no font download, because Helvetica Now is a paid Monotype font. On Windows and Android it renders as Arial. Answered by the user.
- **Icons: Lucide**: add `lucide-react` 1.91.0 (React islands; peer React ^18 ok) and `@lucide/astro` 1.91.0 (Astro; peer Astro ^7 ok), 24px, stroke 1.5. Two new dependencies, approved in the question round.
- **Photos: a folder from the user.** Matched to samples by file name and copied to `src/assets/design-system/` (optimized through `astro:assets`, not shipped raw from `public/`). Until the folder arrives, the samples show a marked placeholder tile ("Product photo") on their pastel background. **Still needed: the folder path.**
- **Ratings (default picked, the question got no answer):** a `StarRating` primitive is built and shown on `/design-system` with a visible "Sample" label. `ProductCard` only renders stars when given a rating, and no real card gets one until a reviews data source exists, because AGENTS.md forbids invented ratings.
- **Token naming.** The sheet's colors keep their sheet names: `--color-brand` (#E10600, the sheet's "Primary"), `--color-ink` (#111111), `--color-background` (#F7F1E9), `--color-surface` (#EDE3DB), `--color-text-secondary` (#6B7280), `--color-success` (#2F6B3A), `--color-warning` (#F6A21A), `--color-info` (#2563EB), `--color-sale` (#FF6B6B), `--color-border` (#E5E7EB). Tailwind's `primary` is set to the ink black, not the red, because every filled button in the sheet is black and the kit's components use `bg-primary` for their buttons (Add to Cart in the cart drawer and option picker). Reason: the kit then matches the sheet with no edits to shipped files. Easy to flip if you'd rather keep "primary" = red.
- **Kit aliases** (the kit's components read these, AGENTS.md says alias them): `foreground` → ink, `primary-foreground` and `background`-on-dark → white, `muted-foreground` → text-secondary, `secondary` → surface, `destructive` → brand red, `rounded-control` → the button radius, `rounded-md`/`rounded-lg` → the card radius scale.
- **Brand marks.** The swoosh becomes a "KIX" wordmark placeholder (text, marked `data-placeholder`). Nike product names in the sheet become our own sample data (coffee), per AGENTS.md.
- **Sample copy (coffee, defaults):** nav `COFFEE · EQUIPMENT · CUSTOMIZE · MEMBERSHIP`; chips `All · Espresso · Filter · Decaf · Single Origin · Blends`; typography sample "New Release / Kix House Blend / Bold taste. Roasted for today. / A modern blend with origin details and premium beans."; size selector `100 g · 250 g · 500 g · 1 kg` plus a Grind group (`Whole bean · Espresso · Filter · French press`); thumbnail labels `Front · Back · Side · Top · Bottom · 3D View`; product cards: four sample bags from `src/data/mock.ts` (DTO-shaped, `ProductSummary`), prices in Rupiah because the site currency is IDR. Breadcrumb "Home / Coffee / Kix House Blend / Customize".
- **`/design-system` route:** not linked from the nav, `noindex`, no Wix data reads (mock data only), so it needs no `routeRules` entry.
- **`npm run check`:** AGENTS.md requires it but the project has no `check` script and no `@astrojs/check`. Adding `@astrojs/check` (dev dependency) and `"check": "astro check"` is a third new dependency, listed here for approval.
- **Baseline commit first.** The working tree holds the uncommitted kit setup (storefront data layer, pages, AGENTS.md, prompts/). Step 0 commits it as-is, so this plan's steps commit cleanly on top.

## Context

- Image: the attached design system sheet, 1536×1024. It is a sheet, not a 1440 page: colors and the type scale are given as numbers in it; every other size is measured from the image and scaled by 1440/1536 = 0.9375 (marked *est.* below).
- Files read: `AGENTS.md`, `src/styles/global.css`, `src/layouts/SiteLayout.astro`, the kit components in `src/components/storefront/` (token usage: `bg-primary` ×5, `bg-foreground` ×5, `text-muted-foreground` ×32, `border-border` ×23, `bg-secondary` ×6, `text-destructive` ×5, `rounded-control` ×16, `rounded-md` ×12), `package.json` / `npm ls` (Astro 7.3.3, Tailwind 4.3.3, React 18.3.1, @astrojs/react 6.0.6).
- Docs: Tailwind v4 theme variables <https://tailwindcss.com/docs/theme> (namespaces `--color-*`, `--text-*` with `--text-*--line-height`, `--radius-*`, `--font-*`); Lucide <https://lucide.dev/guide/packages/lucide-react>, <https://lucide.dev/guide/packages/lucide-astro>. To re-read before building.
- Skills: `wix-headless-kit` (storefront playbook: kit tokens and the rule to restyle shipped components through tokens only).

## Approach

**Tokens** (`@theme` in `global.css`, replacing the current neon theme):

| group | tokens |
|---|---|
| color | the 10 sheet colors above; soft tints for badges *(est.)*: `--color-brand-soft` #FDE7E6, `--color-sale-soft` #FFE5E5, `--color-info-soft` #E3EBFB, `--color-success-soft` #E4EFE6, `--color-warning-soft` #FCEBD2 with text `--color-warning-strong` #8A5A1E, `--color-neutral-soft` #ECECEE; button states: hover #555A60, pressed #3A3A3A, disabled #D1D5DB *(est.)*; pastel tile backgrounds `--color-tile-1…4` (cream #F3E3D3, mint #D7ECE8, peach #F8E1C8, pink #F9D6D3) *(est.)* |
| type | `--text-display` 56/64, `--text-h1` 40/48, `--text-h2` 32/40, `--text-h3` 24/32, `--text-body` 16/24, `--text-small` 14/20, `--text-caption` 12/16 (from the sheet); weights: headings and labels 700, body 400 |
| radius | `--radius-control` 4px (buttons, inputs, size boxes, badges) *(est.)*; `--radius-card` 8px (cards, tiles, panels) *(est.)*; chips `9999px` (pill, from the sheet) |
| size | control height 48px (buttons, inputs) *(est. 50×0.9375)*; icon button 54px square *(est.)*; size box 48×32 *(est.)*; swatch 32px with 2px ring when selected *(est.)*; thumbnail 78px square, label under *(est.)*; icon 24px stroke 1.5 |
| motion | `--ease-standard` and `--duration-fast` 150ms for hover/press |

**Primitives** (`src/components/ui/*.astro` + `src/components/ui/react/*.tsx`, same classes from `@layer components`): `Button` (variants `primary` black filled with leading icon + trailing chevron, `secondary` outlined white, `outline-icon` for Save Design; states default/hover/pressed/disabled), `IconButton` (outline; `filled` dark variant), `Input` (with leading icon, trailing icon button for the password eye), `Select` (native `<select>` styled with chevron), `QuantityStepper`, `Header` sample nav (wordmark, uppercase links with active underline weight, bag and user icons), `Breadcrumb`, `Chip` (pill, active = black filled), `ProductCard` (pastel tile, image, square bag button bottom-right, badge top-left, uppercase name, price with sale price in sale red and struck "was" in secondary, optional `StarRating`), `Thumbnail` (+ selected border, label), `Swatch` (circle, selected ring), `SizeBox` (selected = black 1.5px border), `Badge` (`brand` NEW RELEASE white on red, `sale` 16% OFF, `info` BESTSELLER, `neutral` LIMITED, `success` IN STOCK, `warning` CUSTOMIZABLE), `StarRating` (Lucide `star`, filled/half/empty), `Icon` (Lucide wrapper, 24px). React twins only for the ones islands need now: Button, IconButton, Chip, Badge, ProductCard, Swatch, SizeBox, QuantityStepper, StarRating.

**Page** `src/pages/design-system.astro`: the sheet's ten panels in the same 4-column grid at 1440, each a card on the surface color with a bold title and secondary subtitle, every primitive rendered from `src/components/ui/`. Layout (grid columns, panel sizes) in `src/styles/site.css`.

**Kit and existing pages:** kit components restyle through the aliases above, no shipped-file edits. Existing pages that use the old tokens (`accent`, `font-display`, `.eyebrow`) get the minimum swap to the new tokens so they still build: the full redesign is later plans.

No new events, secrets, or Wix calls.

## Steps

- [x] 0. Commit the current working tree as the baseline (check: `git status` clean).
- [x] 1. Add `lucide-react`, `@lucide/astro`, `@astrojs/check`, and the `check` script (check: `npm ls lucide-react @lucide/astro @astrojs/check` resolves; `npm run check` runs).
- [x] 2. Replace the `@theme` block with the tokens above plus the kit aliases; swap the old tokens in existing pages (check: `npm run build` passes; `grep -rn "accent\|font-display\|eyebrow" src` empty).
- [x] 3. Primitive styles in `@layer components` + Astro primitives (check: `npm run check` 0 errors).
- [x] 4. React twins (check: `npm run check` 0 errors; a twin and its Astro primitive render identical class strings, compared in the page's HTML).
- [x] 5. `src/data/mock.ts` coffee samples (DTO-shaped) + sample photos from the user's folder, or placeholders (check: `npm run check`).
- [x] 6. `/design-system` page and `site.css` grid (check: page answers 200 locally; `noindex` present).
- [x] 7. Visual compare at 1440 and 390, list differences, fix, repeat (check: screenshots side by side with the sheet).
- [x] 8. Open the cart drawer and a product page's option picker to confirm the kit picks up the new look (check: screenshots).

Each step is committed when its check passes.

## Files

- Create: `src/components/ui/{Button,IconButton,Input,Select,QuantityStepper,Header,Breadcrumb,Chip,ProductCard,Thumbnail,Swatch,SizeBox,Badge,StarRating,Icon}.astro`, `src/components/ui/react/{Button,IconButton,Chip,Badge,ProductCard,Swatch,SizeBox,QuantityStepper,StarRating}.tsx`, `src/pages/design-system.astro`, `src/styles/site.css`, `src/data/mock.ts`, `src/assets/design-system/*` (user photos).
- Change: `src/styles/global.css`, `package.json`, `package-lock.json`, `src/layouts/SiteLayout.astro`, `src/pages/index.astro`, `src/pages/shop.astro`, `src/pages/category/[slug].astro`, `src/components/storefront/{ProductCard,ShopView,ProductDetailView}.tsx` (token swaps only), `prompts/README.md`.

## Acceptance criteria

- WHEN `/design-system` is opened at 1440px THE SITE SHALL show the ten panels of the sheet in the same arrangement, with the sheet's exact colors and type scale.
- WHEN a button is hovered, pressed, or disabled THE SITE SHALL show the matching state from the Buttons panel.
- WHEN any page renders THE SITE SHALL take every color, font, radius and motion value from `global.css` tokens (no hex values or arbitrary sizes in components).
- WHEN the cart drawer or the option picker renders THE SITE SHALL use the new tokens (black buttons, Helvetica, the new radii) with no edits to the shipped files.
- WHEN a product card has no rating data THE SITE SHALL show no stars.
- WHEN `/design-system` is opened at 390px THE SITE SHALL stack the panels in one column, keeping each panel's internal layout readable.

## Verification

- `npm run check` and `npm run build` output.
- `curl` the local `/design-system` → 200 and the `noindex` meta.
- Screenshots of `/design-system` at 1440px and 390px (device emulation), next to the sheet, with the list of differences found and fixed, and which values were estimated.
- Screenshots of the cart drawer and a product page with the new tokens.
- `grep` that components hold no hex colors.

## Risks and open questions

- **Contrast:** the sheet's sale red #FF6B6B on the background #F7F1E9 is about 2.4:1, and text secondary #6B7280 on #F7F1E9 is about 4.4:1, both under WCAG AA 4.5:1 for small text. Built exactly as the sheet says; flagged for a decision later.
- **Font:** without Helvetica Now, Windows and Android show Arial, which is wider than the sheet.
- Every size other than colors and type scale is estimated from a raster image.
- Waiting on the photo folder path; without it the samples ship with placeholders.
- No credits or money spent.

## Result

**Shipped:** tokens + kit aliases in `src/styles/global.css` (Tailwind v4 `@theme`) and primitive classes in its `@layer components`; 16 Astro primitives in `src/components/ui/` (plan's 15 + `Wordmark`); 9 React twins in `src/components/ui/react/` (+ `cx.ts`); `src/data/mock.ts`; `/design-system` (noindex, not linked) with layout in `src/styles/site.css`. The kit's cart drawer and option picker take the new look with no edits to their files. `npm run check` (0 errors) and `npm run build` pass; page has no horizontal overflow at 1440 or 390.

**Differences from the plan:**
- `npm run check` needed an npm `overrides` entry: `@astrojs/astro2tsx` → `@emnapi/runtime@2.0.0-beta.3`. Without it `@napi-rs/wasm-runtime` resolved the hoisted 1.11.3 and `convertToTsx` came back undefined, so every `.astro` file failed to convert.
- Check passing then surfaced 2 type errors in the kit's item pages (`<SEO.Tags>` given a possibly-null config); now rendered only when the config loaded, so the layout's own `<title>` is the fallback.
- Tokens added during the visual pass: `--text-subtitle` (20/28) and `--text-specimen` (96px) instead of arbitrary sizes; `--color-panel` / `--color-field` surfaces; `--radius-panel` 12px.
- `font-display` stayed as a token (Helvetica Now Display stack), so the plan's grep for it was dropped; `accent` and `.eyebrow` are gone.
- The header primitive hides its links behind a menu button under `md` (the header overflowed the 390px page). The menu's panel is not built yet.
- Badges panel wraps instead of a fixed 2-column grid (CUSTOMIZABLE overflowed the panel at 1440).
- Photos: no folder arrived, so every sample shows the marked "Product photo" / "Photo" placeholder.

**Values estimated from the image:** every size except the 10 colors and the 7 type steps: radii (4/8/12px), control height 48, icon button 54, size box 48×32, swatch 32, thumbnail 72, badge tints, button hover/pressed/disabled colors, pastel tiles, column ratios of the three rows.

**Lessons:**
- The Astro dev server goes stale after edits to CSS or new class names, and a restart in the middle of dependency optimisation leaves `node_modules/.vite` inconsistent (islands fail to hydrate with "Failed to fetch dynamically imported module"). Fix: `astro dev stop`, `rm -rf node_modules/.vite`, start, load the page once before testing.
- Grid rows built with plain `fr` let content set the width; use `minmax(0, Nfr)` to hold the sheet's ratios.

**One-shot prompt:** "Build plan 01's design system: Tailwind v4 tokens from the sheet with kit aliases (primary = ink black, red = brand), system Helvetica, Lucide icons, primitives in src/components/ui with React twins, a noindex /design-system page; add @astrojs/check with the @emnapi/runtime override; placeholders for photos; compare at 1440/390."
