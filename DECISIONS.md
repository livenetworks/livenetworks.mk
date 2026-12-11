# Architectural & Content Decisions (`DECISIONS.md`)

All project decisions confirmed with Dalibor Šojić are recorded here before implementation.

---

## Confirmed Context

| ID | Topic | Decision | Date |
|---|---|---|---|
| **D-00** | **Deployment & Git Workflow** | Built static site is committed directly to Git (`origin: git@github.com:livenetworks/livenetworks.mk.git`) and automatically deployed to **Cloudflare**. | 2026-12-11 |
| **ENV-1** | **Tooling Verification** | `ln-ashlar` MCP server is active and verified (`getting-started`, `presentation`, `scss-architecture`, `html-markup-rules`, `accessibility` doctrines consulted). Built-in `image-generator` agent is available for custom image generation. | 2026-12-11 |

---

## Phase 0 — Open Decisions (Asked One by One)

| # | Topic | Status | Decision / Notes |
|---|---|---|---|
| **1** | **How `ln-ashlar` is included** | ✅ **Confirmed** | **Option A — CDN (`jsDelivr`, pinned release tag)** to start, since `ln-ashlar` is Live Networks' own library. Can switch to Option C (self-hosted precompiled) or Option B (npm + SCSS) later if needed. |
| **2** | **Form & Newsletter endpoints** | ✅ **Deferred** | Deferred for much later. Forms will use `{{FORM_ENDPOINT}}` and `{{NEWSLETTER_ENDPOINT}}` placeholders tracked in `TODO.md`. |
| **3** | **Contact details** | ✅ **Confirmed** | Phone (`+389 78 373 101`) and email (`info@livenetworks.mk`) only for now (protected with `data-ln-obfuscator`); city Kumanovo, North Macedonia where applicable. No street address, working hours, or map embed for now. |
| **4** | **Canonical domain** | ✅ **Confirmed** | **`https://livenetworks.mk`** (no `www`). |
| **5** | **Logo & Favicon files** | ✅ **Confirmed & Saved** | Horizontal SVG saved locally at `assets/img/logo-horizontal.svg` (`511×113`) and loaded strictly via `<img src="/assets/img/logo-horizontal.svg" ...>` (never pasted inline). Favicon SVG saved at `assets/img/favicon.svg` (extracted verbatim from the official `XMLID_186_` symbol in `logo-horizontal.svg`, as `livenetworks.mk/wp-content/...` already switched to `"Hello world"` on Cloudflare; replaceable anytime if a separate local file exists) and linked in `head.html`. |
| **6** | **Default visual mode** | ✅ **Confirmed** | **Automatic OS/system preference (`prefers-color-scheme`)** — no forced `data-mode` on `<html>`, so Ashlar natively renders both Light and Dark mode based on the visitor's computer settings, with `data-mode="dark"` islands on `photo-backdrop` Hero/CTA blocks AND globally on **`#site-footer`** (dark dressed-stone ashlar `photo-backdrop`). |
| **7** | **Static partials & Cloudflare output folder** | ✅ **Confirmed** | Source files and `_partials/` in `src/`; zero-dependency `node tools/build.mjs` builds static HTML + copies `assets/`, `robots.txt`, `sitemap.xml` into **`dist/`**, which is committed to Git and deployed by Cloudflare. |
| **8** | **Company certifications & ISO/IEC 42001** | ✅ **Confirmed** | All three company certifications are active and valid (`ISO 9001:2015`, `ISO/IEC 27001:2022`, `ISO/IEC 20000-1:2018`). Footer will display certification badges/logos + link to official verifier (`{{CERT_LOGOS}}` / `{{CERT_VERIFIER_URL}}` tracked in `TODO.md`). **Yes**, also include Dalibor's **`ISO/IEC 42001`** auditor scope alongside ISO 9001 & ISO/IEC 27001. |
| **9** | **Element-to-service visual mapping** | ✅ **Confirmed** | One cohesive cinematic twilight nature world (`#336EB6` blue-slate atmosphere), used as subtle foundational symbolism (not a rigid menu): **Cybersecurity → Earth** (basalt/rock strata) · **Managed Email → Water** (filtered crystal clarity) · **Web Services → Air** (horizon, mist & light over ridges) · **ISO 27001 → Fire as artisan forged steel with restrained ember glow** (no literal flames). |
| **10** | **Macedonian URL slugs** | ✅ **Default set** | Mirrored slugs under `/mk/` (e.g. `/mk/services/cybersecurity/`) for 1:1 `hreflang` pairing (can adjust before Step 12 if desired). |
| **11** | **BEC Case Study figure** | ✅ **Confirmed** | Use **`"a significant sum"`** (*„значителна сума“*) — no specific dollar/euro figure needed. |
| **12** | **Backup & Recovery Copy Rule (`RPO`)** | ✅ **Confirmed** | Never overpromise generic `"zero data lost"` as a blanket claim. Use **`Zero ransom paid`** paired with **recovery within agreed `RPO` (Recovery Point Objective — acceptable data-loss window, explained in plain business terms)** alongside `RTO` where relevant. |
| **13** | **PCI DSS Case Study (`pci-dss-remediation`)** | ✅ **Confirmed** | Keep the **`"From FAIL to PASS"`** PCI DSS case study (server rebuild, SSH/TLS/firewall hardening, executive + technical reports, compliance achieved), **without** mentioning specific vulnerability counts (`4 high + 127 medium` omitted). |
