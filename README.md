# Live Networks (`livenetworks.mk`) — Website Build Brief & Architecture

Static, SEO-ready bilingual marketing website (**English** primary + **Macedonian**) for **Live Networks**, built strictly on **`ln-ashlar`** doctrines with zero third-party runtime frameworks.

- **Owner / Reviewer:** Dalibor Šojić (founder)
- **Deployment model:** Built static output committed to Git → automatic deploy to Cloudflare.
- **Workflow rule:** Strictly **step-by-step**. One phase task or one page at a time, followed by review. One question at a time during decisions. Never invent facts (`{{PLACEHOLDER}}` + `TODO.md`).

---

## 1. Tech & Architectural Rules (`ln-ashlar` Doctrine)

- **Stack:** Semantic HTML5 + `ln-ashlar` (`ln-ashlar-landing` / `ln-ashlar` CSS + self-initializing `ln-ashlar.iife.js`) + project styles (`site.css` / `site.scss`).
- **Zero other runtime dependencies:** No React/Vue, no Tailwind/Bootstrap, no jQuery, no external icon fonts, no Google Fonts CDN, no analytics until requested.
- **Typography:** Self-hosted `woff2` in `/assets/fonts/` — **Plus Jakarta Sans** (headings) & **DM Sans** (body), `font-display: swap`, preloaded primary weights.
- **Pure Semantic HTML & Anti-BEM:**
  - Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`).
  - Every major section carries a semantic `id` (`#hero`, `#misconceptions`, `#services`, `#approach`, `#results`, `#principles`, `#credibility`, `#newsletter`, `#faq`, `#cta`, …).
  - Repeating siblings are always `<ul>/<li>` or `<ol>/<li>`.
  - No single-use BEM classes (`.service-card__title`, etc. forbidden) and **zero inline `style=""`**.
  - Interactive wiring strictly via `ln-ashlar` declarative attributes (`ln-accordion`, `ln-toggle`, `ln-validate`, `ln-obfuscator`, `ln-external-links`), verified against `ln-ashlar` MCP (`get_markup`, `get_attribute`, `review_code`).
- **Theming & Brand:**
  - Brand primary `#336EB6` applied via Ashlar design tokens (`--brand-primary` + contrast-verified `--color-accent-fg`), never raw hex values in components.
  - Default surface mode + scoped theme islands (`data-mode="dark"`) for hero/CTA blocks and `photo-backdrop` regions.
- **Static Partials Build:**
  - Shared partials (`head`, `header`, `footer` for EN & MK) compiled at build time via zero-dependency `tools/build.mjs` so crawlers receive complete static HTML (never runtime `ln-include` for navigation).
- **Performance & Accessibility Targets:**
  - Mobile Lighthouse ≥ 95 across all 4 categories; LCP < 2.5 s; CLS ≈ 0.
  - WCAG 2.2 Level AA minimum (preserving Ashlar's 7:1 text/fill contrast budget).

---

## 2. Folder Structure

> Note: Exact build output folder (`dist/` vs root publish path for Cloudflare) will be finalized in Phase 0 alongside the Ashlar inclusion path.

```text
/
├─ README.md              ← project brief & architecture rules
├─ DECISIONS.md           ← confirmed architectural & content decisions
├─ TODO.md                ← build checklist, {{PLACEHOLDERS}}, and open items
├─ CHANGELOG.md           ← step-by-step progress log
├─ src/
│  ├─ _partials/          ← head.html, header.html, footer.html (EN + MK)
│  ├─ index.html          ← Home (EN)
│  ├─ services/
│  │  ├─ index.html
│  │  ├─ cybersecurity/index.html
│  │  ├─ managed-email/index.html
│  │  ├─ iso-27001/index.html
│  │  └─ web/index.html
│  ├─ case-studies/
│  │  ├─ index.html
│  │  ├─ ransomware-recovery/index.html
│  │  ├─ bec-attack-prevention/index.html
│  │  ├─ banking-phishing-detection/index.html
│  │  └─ pci-dss-remediation/index.html
│  ├─ about/index.html
│  ├─ contact/index.html
│  ├─ 404.html
│  └─ mk/                 ← Macedonian mirror tree
├─ assets/
│  ├─ css/
│  ├─ js/                 ← only if strictly needed beyond ln-ashlar
│  ├─ fonts/              ← self-hosted Plus Jakarta Sans & DM Sans (.woff2)
│  ├─ img/                ← optimized .avif + .webp images
│  ├─ icons/              ← SVG sprite
│  └─ vendor/ln-ashlar/   ← if precompiled self-hosted path is selected
├─ images/
│  ├─ raw/                ← master generated PNGs (gitignored / non-deployed)
│  └─ PROMPTS.md          ← reproducible prompt sheet for every site & OG image
├─ tools/
│  └─ build.mjs           ← static partial assembler / build script
├─ robots.txt
└─ sitemap.xml
```

---

## 3. Step-by-Step Build Order

Each step stops for Dalibor's review before moving to the next:

| Step | Deliverable |
|---|---|
| **0** | Phase 0 decisions (`DECISIONS.md`), `README.md`, `TODO.md`, `CHANGELOG.md` |
| **1** | Skeleton: folders, `ln-ashlar`, self-hosted fonts, brand tokens, header/footer partials, build script, style-test page + **4-element image style test** |
| **2** | **Home** (`/`) — EN |
| **3** | **Cybersecurity** pillar (`/services/cybersecurity/`) — EN |
| **4** | **Managed Email** pillar (`/services/managed-email/`) — EN |
| **5** | **ISO 27001** pillar (`/services/iso-27001/`) — EN |
| **6** | **Web Services** pillar (`/services/web/`) — EN |
| **7** | **Services** overview (`/services/`) — EN |
| **8** | **About** (`/about/`) — EN |
| **9** | **Case Studies** index + 4 case studies (`/case-studies/…`) — EN (one at a time) |
| **10** | **Contact** (`/contact/`) + **404** — EN |
| **11** | **Image pass**: OG images (1200×630), `images/PROMPTS.md` consolidation, size/weight audit |
| **12** | **Macedonian (`/mk/`) versions**, page by page, in the same order |
| **13** | **SEO technical pass**: JSON-LD schemas, `sitemap.xml` (with `xhtml:link`), `robots.txt`, `hreflang`, canonicals, OG tags |
| **14** | **Final QA pass** (§10 checklist) + Lighthouse verification |
