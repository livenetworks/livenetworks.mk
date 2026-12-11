# Changelog (`CHANGELOG.md`)

Step-by-step build log for the Live Networks website.

---

## [Step 0 — Initialization & Phase 0 Decisions] — 2026-12-11

### Built
- Verified `ln-ashlar` MCP server availability and read core doctrines (`getting-started`, `presentation`, `scss-architecture`, `html-markup-rules`, `accessibility`, `theming`, `tokens`, `typography`, `layout`, `cards`, `sections`, `breadcrumbs`).
- Verified `image-generator` subagent availability for custom site & OG visual generation.
- Confirmed Phase 0 decisions with Dalibor one by one in `DECISIONS.md`:
  - **Ashlar inclusion:** Option A — CDN (`@livenetworks/ashlar@2.8.0` via `jsDelivr`, pinned tag), switchable to C or B later if needed.
  - **Forms/Newsletter:** Deferred (`{{FORM_ENDPOINT}}`, `{{NEWSLETTER_ENDPOINT}}`).
  - **Contact details:** Phone `+389 78 373 101` and email `info@livenetworks.mk` (protected via `ln-obfuscator`), city Kumanovo, North Macedonia.
  - **Canonical domain:** `https://livenetworks.mk`.
  - **Logo:** Downloaded official horizontal vector logo to `assets/img/logo-horizontal.svg`.
  - **Polarity:** Automatic OS `prefers-color-scheme` (light + dark) with scoped `data-mode="dark"` islands on photographic Hero/CTA regions.
  - **Build output:** Zero-dependency `node tools/build.mjs` compiling `src/` → `dist/` (committed to Git for Cloudflare auto-deploy).
  - **Certifications:** `ISO 9001:2015`, `ISO/IEC 27001:2022`, `ISO/IEC 20000-1:2018` + Dalibor's `ISO/IEC 42001` auditor scope (footer badge SVGs & verifier URL tracked as `{{CERT_LOGOS}}` / `{{CERT_VERIFIER_URL}}`).
  - **Visual direction:** Unified twilight nature atmosphere (`#336EB6` blue-slate grade) across Earth, Water, Air, and Fire/Embers.

### Files Created
- `README.md`, `DECISIONS.md`, `TODO.md`, `CHANGELOG.md`, `.gitignore`
- `assets/img/logo-horizontal.svg`

---

## [Step 1 — Skeleton, Design Tokens, Partials, Build Script & 4-Element Image Style Test] — 2026-12-11

### Built
- Self-hosted variable fonts in `assets/fonts/`:
  - `plus-jakarta-sans-latin.woff2` & `plus-jakarta-sans-latin-ext.woff2` (headings)
  - `dm-sans-latin.woff2` & `dm-sans-latin-ext.woff2` (body)
  - `inter-cyrillic.woff2` (Unicode-ranged Cyrillic fallback for Macedonian `/mk/` pages; zero download overhead on English pages)
- Created SVG sprite `assets/icons/icons.svg` and inline build partial `src/_partials/icons.html` incorporating UI stroke icons and `#ln-brand-logo` (exact vector paths from `logo-horizontal.svg` wired to polarity-adaptive `--logo-primary` and `--logo-tagline` tokens).
- Authored `assets/css/site.css` with zero raw hex values, contrast-solved `--brand-primary` (`213 56% 46%` in light mode paired with white; lifted to `213 76% 66%` in dark mode paired with `--color-ink`), skip-navigation link, photo-backdrop scrims, and `prefers-reduced-motion` safeguards.
- Authored bilingual static HTML partials in `src/_partials/`: `head.html`, `header.html`, `footer.html`, `header-mk.html`, `footer-mk.html`, `icons.html`.
- Authored zero-dependency `tools/build.mjs` compiling `src/` into `dist/` with canonical URLs, 1:1 `hreflang` (`en`, `mk`, `x-default`), equivalent-page language switcher links, and static asset copying.
- Authored `images/PROMPTS.md` and generated, inspected, regenerated (`element-forge` updated with clearly visible incandescent embers & controlled artisan flame per Dalibor's feedback), and optimized all 4 elemental style-test images (`.avif` + `.webp` at `1600w` and `960w`, all `< 80 KB`).
- Built `/style-test/` (`src/style-test/index.html` → `dist/style-test/index.html`) and `/mk/style-test/` (`src/mk/style-test/index.html` → `dist/mk/style-test/index.html`).

### Files Created / Modified
- `assets/fonts/plus-jakarta-sans-latin.woff2`, `assets/fonts/plus-jakarta-sans-latin-ext.woff2`, `assets/fonts/dm-sans-latin.woff2`, `assets/fonts/dm-sans-latin-ext.woff2`, `assets/fonts/inter-cyrillic.woff2`
- `assets/icons/icons.svg`
- `assets/css/site.css`
- `assets/img/element-earth.{webp,avif}`, `assets/img/element-earth-960w.{webp,avif}`
- `assets/img/element-water.{webp,avif}`, `assets/img/element-water-960w.{webp,avif}`
- `assets/img/element-air.{webp,avif}`, `assets/img/element-air-960w.{webp,avif}`
- `assets/img/element-forge.{webp,avif}`, `assets/img/element-forge-960w.{webp,avif}`
- `images/PROMPTS.md` (plus master raw PNGs in gitignored `images/raw/`)
- `src/_partials/head.html`, `src/_partials/icons.html`, `src/_partials/header.html`, `src/_partials/footer.html`, `src/_partials/header-mk.html`, `src/_partials/footer-mk.html`
- `src/style-test/index.html`, `src/mk/style-test/index.html`
- `tools/build.mjs`
- `dist/` (compiled output)

### Open / Next
- Completed Step 1 v1 skeleton; refined in Step 1.1 below after Dalibor's visual & interactivity feedback.

---

## [Step 1.1 — Design & Interactivity Elevation (`style-test` v2)] — 2026-12-11

### Built
- Consulted `ln-ashlar` MCP contracts for `ln-typewriter`, `ln-marquee`, `ln-reveal`, `ln-scroll`, `ln-scrollspy`, `ln-count`, `ln-tabs`, `ln-link`, `ln-modal`, and `motion`.
- Upgraded `assets/css/site.css` (maintaining 0 raw hex colors and 0 single-use BEM classes):
  - CSS scroll-driven reading progress rail on `.site-header::after` (`animation-timeline: scroll(root block)` via `ln-scroll-grow-x`).
  - Sticky section sub-navigation bar (`#page-subnav`) driven by `ln-scrollspy` + `ln-scroll`.
  - Elevated 2-column Hero (`#hero`) with `ln-typewriter` live phrase rotation (container-scaled `4.1cqi` typography + locked `--typewriter-lines: 2` multi-line height envelope eliminating vertical layout shift when longer sentences wrap) and floating `.glass-panel` Operational Security Posture snapshot.
  - Added **Partnerships & Clients (`#partners`)** sunken `.pattern-dots` band with edge-faded counter-rotating **`ln-marquee`** tracks using explicit `{{PARTNER_1}}`–`{{PARTNER_6}}` and `{{CLIENT_1}}`–`{{CLIENT_6}}` placeholders tracked in `TODO.md`.
  - Upgraded 4-Element Bento Cards with `data-ln-link` whole-card clickability, `.ln-link-status` viewport preview pill, staggered `data-ln-reveal` entrance, compositor-only hover photo zoom, and lighter right-side scrim so the photography shines clearly.
  - Added Interactive Defense Console (`#interactive-showcase`) combining `.split-layout`, `.mockup-frame`, and 3-tab `ln-tabs` (including the pure HTML/CSS Clean Inbox Gateway preview).
  - Added Scroll-Lit Artisan Process Timeline (`ol.timeline`) driven by Ashlar's CSS `--ln-lit` view-timeline engine.
  - Wired `data-ln-count` + `data-ln-number` animated count-up metrics in `#stats` and native top-layer `<dialog class="ln-modal" data-ln-modal id="assessment-modal">`.
- Updated both `/style-test/` (EN) and `/mk/style-test/` (MK, testing Cyrillic `ln-typewriter` + `ln-marquee`) and rebuilt `dist/`.

### Files Modified
- `assets/img/footer-stone.{webp,avif}` & `assets/img/footer-stone-960w.{webp,avif}` (dressed basalt/slate ashlar stonework backdrop for `#site-footer`)
- `images/PROMPTS.md` (added `footer-stone` entry)
- `src/_partials/footer.html` & `src/_partials/footer-mk.html` (upgraded `#site-footer` to `data-mode="dark"` `photo-backdrop` with `<figure><picture>` dressed-stone texture)
- `assets/img/favicon.svg` (official 3-node symbol extracted verbatim from `logo-horizontal.svg`)
- `src/_partials/head.html` (`<link rel="icon" type="image/svg+xml" href="/assets/img/favicon.svg">`)
- `assets/css/site.css` (rewritten as pure, flat, readable multi-line standard CSS without `&` nesting or one-liner squishing; cut byte weight in half to ~12.5 KB by relying directly on `ashlar-landing.css` built-in `.site-header`, `.site-footer`, `.bento-card`, `.bento-header`, `.photo-backdrop`, `.feature-grid-4`, `.feature-card`, and `[data-ln-accordion]`, keeping only self-hosted `@font-face`, brand tokens, `#site-header`/`#site-footer` ID deltas, `#hero`/`[data-ln-typewriter]`, and `#partners` marquee rules)
- `assets/icons/icons.svg` (externalized sprite; removed pasted `#ln-brand-logo` paths)
- `src/_partials/header.html`, `src/_partials/footer.html`, `src/_partials/header-mk.html`, `src/_partials/footer-mk.html` (logo now loaded strictly as `<img src="/assets/img/logo-horizontal.svg" width="188" height="42" alt="Live Networks">`, never pasted inline; UI icons referenced from `/assets/icons/icons.svg#...`; deleted `src/_partials/icons.html`)
- `tools/build.mjs`
- `src/style-test/index.html`
- `src/mk/style-test/index.html`
- `DECISIONS.md`, `TODO.md`, `CHANGELOG.md`
- `dist/` (recompiled)

### Open / Next
- Awaiting Dalibor's review of the elevated `/style-test/` design & interactivity, and confirmation on which real partner logos/names and client marks (or anonymized sectors) to populate in `#partners`.
