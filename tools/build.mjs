#!/usr/bin/env node
/**
 * Live Networks (livenetworks.mk) — Zero-Dependency Static Site Builder
 *
 * Compiles HTML pages from `src/` (injecting `_partials/` for EN and MK,
 * page metadata, active nav states, and 1:1 language switcher links) and
 * copies static `assets/`, `robots.txt`, and `sitemap.xml` into `dist/`
 * for direct Git commit and automatic Cloudflare deployment.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const PARTIALS_DIR = path.join(SRC_DIR, '_partials');
const ASSETS_DIR = path.join(ROOT, 'assets');
const DIST_DIR = path.join(ROOT, 'dist');

async function exists(targetPath) {
    try {
        await fs.access(targetPath);
        return true;
    } catch {
        return false;
    }
}

async function walkHtmlFiles(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
        if (entry.name.startsWith('_')) continue;
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            files.push(...(await walkHtmlFiles(fullPath)));
        } else if (entry.isFile() && entry.name.endsWith('.html')) {
            files.push(fullPath);
        }
    }
    return files;
}

function parsePageMeta(rawHtml, relPath) {
    const match = rawHtml.match(/^\s*<!--\s*@page\s*([\s\S]*?)-->\s*/);
    if (!match) {
        throw new Error(`Missing <!-- @page ... --> metadata block in src/${relPath}`);
    }
    const meta = {};
    for (const line of match[1].split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        const colonIdx = trimmed.indexOf(':');
        if (colonIdx === -1) continue;
        const key = trimmed.slice(0, colonIdx).trim();
        const val = trimmed.slice(colonIdx + 1).trim();
        meta[key] = val;
    }
    return {
        meta,
        bodyHtml: rawHtml.slice(match[0].length),
    };
}

function buildFontPreloads(lang) {
    if (lang === 'mk') {
        return [
            '<link rel="preload" href="/assets/fonts/inter-cyrillic.woff2" as="font" type="font/woff2" crossorigin>',
            '<link rel="preload" href="/assets/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>',
        ].join('\n    ');
    }
    return [
        '<link rel="preload" href="/assets/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>',
        '<link rel="preload" href="/assets/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>',
    ].join('\n    ');
}

function escapeAttr(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;');
}

async function loadPartials() {
    const names = ['head', 'header', 'footer', 'header-mk', 'footer-mk'];
    const partials = {};
    for (const name of names) {
        const filePath = path.join(PARTIALS_DIR, `${name}.html`);
        partials[name] = await fs.readFile(filePath, 'utf8');
    }
    return partials;
}

function applyTemplateTokens(template, tokens) {
    let out = template;
    for (const [key, value] of Object.entries(tokens)) {
        out = out.replaceAll(`{{${key}}}`, value);
    }
    return out;
}

async function build() {
    const partials = await loadPartials();

    // Clean dist/ before rebuild so deleted pages never linger
    await fs.rm(DIST_DIR, { recursive: true, force: true });
    await fs.mkdir(DIST_DIR, { recursive: true });

    const htmlFiles = await walkHtmlFiles(SRC_DIR);
    let builtCount = 0;

    for (const srcFile of htmlFiles) {
        const relPath = path.relative(SRC_DIR, srcFile).replace(/\\/g, '/');
        const raw = await fs.readFile(srcFile, 'utf8');
        const { meta, bodyHtml } = parsePageMeta(raw, relPath);

        const lang = meta.lang || (relPath.startsWith('mk/') ? 'mk' : 'en');
        const isMk = lang === 'mk';
        const pagePath = meta.path || '/';
        const altEn = meta.alt_en || '/';
        const altMk = meta.alt_mk || '/mk/';
        const altSwitchUrl = isMk ? altEn : altMk;
        const navActive = meta.nav_active || '';

        const robotsMeta = meta.robots
            ? `<meta name="robots" content="${escapeAttr(meta.robots)}">`
            : '';

        const lcpPreload = meta.preload_lcp
            ? `<link rel="preload" href="${escapeAttr(meta.preload_lcp)}" as="image" fetchpriority="high">`
            : '';

        const tokens = {
            TITLE: escapeAttr(meta.title || 'Live Networks'),
            DESCRIPTION: escapeAttr(meta.description || ''),
            PATH: pagePath,
            ALT_EN: altEn,
            ALT_MK: altMk,
            ALT_LANG_URL: altSwitchUrl,
            OG_TYPE: meta.og_type || 'website',
            OG_LOCALE: isMk ? 'mk_MK' : 'en_US',
            OG_LOCALE_ALT: isMk ? 'en_US' : 'mk_MK',
            OG_IMAGE: meta.og_image || '/assets/img/og-default.webp',
            ROBOTS_META: robotsMeta,
            FONT_PRELOADS: buildFontPreloads(lang),
            LCP_PRELOAD: lcpPreload,
            NAV_SERVICES_CURRENT: navActive === 'services' ? ' aria-current="page"' : '',
            NAV_CASES_CURRENT: navActive === 'case-studies' ? ' aria-current="page"' : '',
            NAV_ABOUT_CURRENT: navActive === 'about' ? ' aria-current="page"' : '',
            NAV_CONTACT_CURRENT: navActive === 'contact' ? ' aria-current="page"' : '',
        };

        let compiled = bodyHtml
            .replace(/<!--\s*@include\s+head\s*-->/g, partials['head'])
            .replace(/<!--\s*@include\s+header\s*-->/g, isMk ? partials['header-mk'] : partials['header'])
            .replace(/<!--\s*@include\s+footer\s*-->/g, isMk ? partials['footer-mk'] : partials['footer']);

        compiled = applyTemplateTokens(compiled, tokens);

        if (/<!--\s*@include\s+/.test(compiled)) {
            throw new Error(`Unresolved @include directive in src/${relPath}`);
        }

        const outFile = path.join(DIST_DIR, relPath);
        await fs.mkdir(path.dirname(outFile), { recursive: true });
        await fs.writeFile(outFile, compiled, 'utf8');
        builtCount += 1;
    }

    // Copy static assets/
    if (await exists(ASSETS_DIR)) {
        await fs.cp(ASSETS_DIR, path.join(DIST_DIR, 'assets'), { recursive: true });
    }

    // Copy root SEO files when present (robots.txt, sitemap.xml, _headers, _redirects)
    for (const rootStatic of ['robots.txt', 'sitemap.xml', '_headers', '_redirects']) {
        const srcStatic = path.join(ROOT, rootStatic);
        if (await exists(srcStatic)) {
            await fs.copyFile(srcStatic, path.join(DIST_DIR, rootStatic));
        }
    }

    console.log(`Built ${builtCount} HTML page(s) and copied static assets into dist/`);
}

build().catch((err) => {
    console.error(err);
    process.exit(1);
});
