# Live Networks Website — `TODO.md`

Tracks build progress, active `{{PLACEHOLDERS}}` (no invented facts), and open decisions.

---

## 1. Build Roadmap (One Step = One Review)

- [x] **Step 0:** Phase 0 decisions confirmed in `DECISIONS.md`
- [x] **Step 1:** Project skeleton, `ln-ashlar` setup, self-hosted fonts (`Plus Jakarta Sans` + `DM Sans` + `Inter Cyrillic`), brand tokens (`#336EB6`), EN/MK header & footer partials, build script, style-test page, and **4-element image style test** *(awaiting review)*
- [ ] **Step 2:** Home (`/`) — EN
- [ ] **Step 3:** Cybersecurity pillar (`/services/cybersecurity/`) — EN
- [ ] **Step 4:** Managed Email pillar (`/services/managed-email/`) — EN
- [ ] **Step 5:** ISO 27001 pillar (`/services/iso-27001/`) — EN
- [ ] **Step 6:** Web Services pillar (`/services/web/`) — EN
- [ ] **Step 7:** Services overview (`/services/`) — EN
- [ ] **Step 8:** About (`/about/`) — EN
- [ ] **Step 9a:** Case Studies index (`/case-studies/`) — EN
- [ ] **Step 9b:** Case Study 1 — Ransomware Recovery (`/case-studies/ransomware-recovery/`) — EN
- [ ] **Step 9c:** Case Study 2 — BEC Attack Prevention (`/case-studies/bec-attack-prevention/`) — EN
- [ ] **Step 9d:** Case Study 3 — Banking Phishing Detection (`/case-studies/banking-phishing-detection/`) — EN
- [ ] **Step 9e:** Case Study 4 — PCI DSS Remediation (`/case-studies/pci-dss-remediation/`) — EN
- [ ] **Step 10:** Contact (`/contact/`) + `404.html` — EN
- [ ] **Step 11:** Image pass — OG images (1200×630), `images/PROMPTS.md` audit, file weight/srcset check
- [ ] **Step 12:** Macedonian (`/mk/`) pages — page by page, in the same order
- [ ] **Step 13:** SEO technical pass — JSON-LD, `sitemap.xml`, `robots.txt`, `hreflang`, canonicals, OG
- [ ] **Step 14:** Final QA checklist (§10) & Lighthouse verification

---

## 2. Active `{{PLACEHOLDERS}}` (Pending Confirmation)

> Rule: Never invent facts. Any unconfirmed value stays as a placeholder below until Dalibor provides or confirms it.

- `{{FORM_ENDPOINT}}` — Action URL for the `/contact/` form.
- `{{NEWSLETTER_ENDPOINT}}` — Action URL for the `#newsletter` security tips signup form.
- `{{CERT_LOGOS}}` — Official certification badge/logo files (`ISO 9001:2015`, `ISO/IEC 27001:2022`, `ISO/IEC 20000-1:2018`) for the site footer.
- `{{CERT_VERIFIER_URL}}` — Official certification body verification URL(s) for the footer badges.
- `{{PARTNER_1}}` … `{{PARTNER_6}}` — Official technology & infrastructure partner names/logos for the `#partners` `ln-marquee` ticker.
- `{{CLIENT_1}}` … `{{CLIENT_6}}` — Approved public client names/logos (or confirmed anonymized SME sectors) for the `#partners` client marquee track.
- `{{STAT_4}}` — Optional fourth metric slot if a KPI counter strip (`ln-count`) is used on production pages.

---

## 3. Open Items to Confirm with Dalibor

- [x] **Ashlar inclusion:** Confirmed **Option A — CDN** (pinned tag on jsDelivr), with option to switch to C or B later if needed.
- [x] **Cloudflare publish directory & partials assembly:** Confirmed `src/` → `node tools/build.mjs` → **`dist/`** committed to Git for Cloudflare.
- [x] **Form & newsletter handling:** Deferred for later — keep `{{FORM_ENDPOINT}}` and `{{NEWSLETTER_ENDPOINT}}` placeholders for now.
- [x] **Contact details & Map:** Confirmed phone (`+389 78 373 101`) and email (`info@livenetworks.mk`), no street address/hours/map for now.
- [x] **Canonical domain:** Confirmed **`https://livenetworks.mk`** (no `www`).
- [x] **Logo SVG files:** Downloaded and saved locally at `assets/img/logo-horizontal.svg`.
- [x] **Default mode:** Confirmed automatic OS/system preference (`prefers-color-scheme` — no forced `data-mode` on `<html>`, supporting both Light and Dark natively; `data-mode="dark"` scoped only on `photo-backdrop` islands).
- [x] **Certifications & ISO/IEC 42001:** Confirmed all 3 company certs (`ISO 9001:2015`, `ISO/IEC 27001:2022`, `ISO/IEC 20000-1:2018`) + footer badges & verifier link (`{{CERT_LOGOS}}` / `{{CERT_VERIFIER_URL}}`), and confirmed including Dalibor's `ISO/IEC 42001` auditor scope.
- [x] **BEC Case Study figure:** Confirmed **`"a significant sum"`** (no specific dollar/euro amount).
- [x] **PCI DSS Case Study:** Confirmed keeping `"From FAIL to PASS"` remediation narrative without specific vulnerability counts.
- [ ] **Partnerships & Clients marquee content:** Confirm official technology partner names/logos (`{{PARTNER_1}}`…) and whether to publish approved client names/logos (`{{CLIENT_1}}`…) or anonymized client industry sectors.
- [x] **Element-to-service visual mapping:** Confirmed unified `#336EB6` twilight nature direction (Cybersecurity → Earth/basalt, Managed Email → Water/clarity, Web → Air/horizon, ISO 27001 → Forged steel/restrained artisan ember).
- [x] **Macedonian URL slugs:** Using default 1:1 mirrored slugs under `/mk/` (can revisit before Step 12).
