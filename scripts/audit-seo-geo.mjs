// Offline Static SEO, GEO, Performance & Conversion Audit Gate for RayFancy (dist/)
// Checks SEO/GEO standards + P0/P1/P2/P3 optimizations (forms, 13 SKUs, inline SVGs, image dimensions, precompiled CSS, _headers)

import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, "../dist");
const BASE_URL = "https://www.rayfancy-pro.com";

import { seriesPages } from "./series.mjs";
const series = seriesPages(JSON.parse(await readFile(path.resolve(dist, "../data/products.json"), "utf8")), new URL(BASE_URL).host);
const PAGES = [
  ...Object.keys(series),
  "index.html",
  "products.html",
  "about.html",
  "contact.html",
  "projects.html",
  "quality.html",
  "resources.html",
  "privacy.html",
];

const LEFTOVER_PROMPT_SNIPPETS = [
  "Series T Toggle switches",
  "white porcelain light switch",
  "integrated USB-C ports",
  "braided black fabric cable",
  "rotary dimmer switch",
  "V-Ray, Enscape, and Twinmotion",
  "3D Revit families",
  "AURA 250",
  "Background images show the related test scene",
  "Logo / Packaging Mechanical",
  "missing from touchscreens",
  "Switches / Sockets Cycles",
  "Aethelred Architecture",
];

const errors = [];
const warnings = [];
const seenTitles = new Map();
const seenDescriptions = new Map();

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

for (const page of PAGES) {
  const fullPath = path.join(dist, page);
  if (!(await exists(fullPath))) {
    errors.push(`[${page}] Missing built HTML file in dist/. Run "npm run build" first.`);
    continue;
  }

  const html = await readFile(fullPath, "utf8");
  const expectedPath = page === "index.html" ? "/" : `/${page.slice(0, -5)}`;
  const expectedCanonical = `${BASE_URL}${expectedPath}`;

  const config = series[page]?.config;
  if (config) {
    const catalog = await readFile(path.join(dist,"products.html"), "utf8");
    if (!catalog.includes('href="'+config.path+'"')) errors.push("Missing catalog link "+page);
    for (const lang of ["en","es","x-default"]) {
      const target = Object.values(series).find(s=>s.config.lang===(lang==="es"?"es":"en") && s.config.breadcrumbName===config.breadcrumbName);
      if (!html.includes(`hreflang="${lang}" href="${BASE_URL}${target.config.path}"`)) errors.push("Bad hreflang "+page);
    }
    for (const m of config.models) {
      if (!html.includes('id="'+m.slug+'"') || !html.includes(expectedCanonical+'#'+m.slug)) errors.push("Missing model "+m.slug);
    }
    if (html.split("/contact?product=").length-1 < config.models.length) errors.push("Missing inquiries "+page);
  }
  if (!html.match(/<html[^>]*lang="([^"]+)"/i) || html.match(/<html[^>]*lang="([^"]+)"/i)[1] !== (config?.lang || "en")) {
    errors.push(`[${page}] Incorrect lang attribute on <html>.`);
  }

  const titles = [...html.matchAll(/<title>([\s\S]*?)<\/title>/gi)].map((m) => m[1].trim());
  if (titles.length !== 1 || !titles[0]) {
    errors.push(`[${page}] Expected exactly 1 non-empty <title>, found ${titles.length}.`);
  } else {
    const title = titles[0];
    if (title.length < 15 || title.length > 75) {
      warnings.push(`[${page}] <title> length (${title.length}) outside recommended 15-75 chars.`);
    }
    if (seenTitles.has(title)) {
      errors.push(`[${page}] Duplicate <title> shared with ${seenTitles.get(title)}.`);
    }
    seenTitles.set(title, page);
  }

  const descs = [...html.matchAll(/<meta\s+name="description"\s+content="([^"]*)"/gi)].map((m) => m[1].trim());
  if (descs.length !== 1 || !descs[0]) {
    errors.push(`[${page}] Expected exactly 1 <meta name="description">, found ${descs.length}.`);
  } else {
    const desc = descs[0];
    if (desc.length < 90 || desc.length > 170) {
      warnings.push(`[${page}] Meta description length (${desc.length}) outside recommended 90-170 chars.`);
    }
    if (seenDescriptions.has(desc)) {
      errors.push(`[${page}] Duplicate meta description shared with ${seenDescriptions.get(desc)}.`);
    }
    seenDescriptions.set(desc, page);
  }

  const canonicals = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]*)"/gi)].map((m) => m[1]);
  if (canonicals.length !== 1 || canonicals[0] !== expectedCanonical) {
    errors.push(`[${page}] Expected canonical "${expectedCanonical}", found ${JSON.stringify(canonicals)}.`);
  }
  if (!/<meta\s+name="robots"\s+content="[^"]*max-image-preview:large[^"]*"/i.test(html)) {
    errors.push(`[${page}] Missing robots max-image-preview:large directive.`);
  }

  for (const prop of ["og:type", "og:site_name", "og:title", "og:description", "og:url", "og:image"]) {
    if (!new RegExp(`<meta\\s+property="${prop}"\\s+content="[^"]+"`, "i").test(html)) {
      errors.push(`[${page}] Missing Open Graph tag: ${prop}.`);
    }
  }
  for (const tw of ["twitter:card", "twitter:title", "twitter:description", "twitter:image"]) {
    if (!new RegExp(`<meta\\s+name="${tw}"\\s+content="[^"]+"`, "i").test(html)) {
      errors.push(`[${page}] Missing Twitter Card tag: ${tw}.`);
    }
  }
  const ogImage = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i)?.[1];
  if (ogImage && ogImage.startsWith(BASE_URL)) {
    const relAsset = ogImage.slice(BASE_URL.length);
    if (!(await exists(path.join(dist, relAsset)))) {
      errors.push(`[${page}] og:image asset does not exist in dist/: ${relAsset}`);
    }
  }

  const h1Count = [...html.matchAll(/<h1\b[^>]*>/gi)].length;
  if (h1Count !== 1) {
    errors.push(`[${page}] Expected exactly 1 <h1>, found ${h1Count}.`);
  }
  const dirtyHtmlLinks = [...html.matchAll(/href="(\/(?:index|products|about|contact|projects|quality|resources|privacy)\.html[^"]*)"/gi)];
  if (dirtyHtmlLinks.length > 0) {
    errors.push(`[${page}] Found ${dirtyHtmlLinks.length} internal .html links that should use clean canonical URLs.`);
  }

  // P2 Performance checks: zero cdn.tailwindcss.com, zero Material Symbols font, precompiled CSS linked
  if (html.includes("cdn.tailwindcss.com")) {
    errors.push(`[${page}] Still loading blocking runtime cdn.tailwindcss.com script.`);
  }
  if (!html.includes('href="/assets/site-tailwind.css"')) {
    errors.push(`[${page}] Missing precompiled /assets/site-tailwind.css link.`);
  }
  if (html.includes("Material+Symbols+Outlined") || /<span[^>]*material-symbols-outlined/i.test(html)) {
    errors.push(`[${page}] Still contains un-inlined Google Material Symbols font or icon spans.`);
  }

  // P0/P2 Image alt + width/height + leftover template snippet checks
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  for (const tag of imgs) {
    if (!/(?:^|\s)alt="[^"]*"/i.test(tag)) {
      errors.push(`[${page}] Found <img> missing real alt attribute: ${tag.slice(0, 90)}`);
    }
    if (!/\bwidth="\d+"/i.test(tag) || !/\bheight="\d+"/i.test(tag)) {
      errors.push(`[${page}] Found <img> missing explicit width/height attributes: ${tag.slice(0, 90)}`);
    }
  }
  for (const snippet of LEFTOVER_PROMPT_SNIPPETS) {
    if (html.toLowerCase().includes(snippet.toLowerCase())) {
      errors.push(`[${page}] Found leftover Stitch template / AI prompt snippet ("${snippet}").`);
    }
  }

  // P0/P1 Page-specific conversion checks
  if (!html.includes('class="rayfancy-float-widget"')) {
    errors.push(`[${page}] Missing global floating WhatsApp & Quick Inquiry widget.`);
  }
  if (page === "index.html" && !html.includes('id="home-trade-inquiry" action="/api/inquiry"')) {
    errors.push("[index.html] Homepage inquiry form is not wired to /api/inquiry.");
  }
  if (page === "products.html") {
    const skuCount = [...html.matchAll(/<article\s+data-sku-card\b/g)].length;
    if (skuCount !== 48) {
      errors.push(`[products.html] Expected 48 rendered catalog SKU cards (45 118-Series SKUs + 3 separate accessories) from data/products.json, found ${skuCount}.`);
    }
  }

  // GEO checks
  if (!html.includes(`href="${BASE_URL}/llms.txt"`)) {
    errors.push(`[${page}] Missing <link rel="alternate" type="text/plain"> pointing to /llms.txt.`);
  }
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    errors.push(`[${page}] Missing JSON-LD structured data (application/ld+json).`);
  } else {
    for (const match of ldMatches) {
      try {
        const parsed = JSON.parse(match[1]);
        const types = new Set((parsed["@graph"] || [parsed]).map((n) => n["@type"]));
        if (!types.has("Organization") || !types.has("WebSite")) {
          errors.push(`[${page}] JSON-LD @graph missing core Organization or WebSite entity.`);
        }
        if (page !== "index.html" && !types.has("BreadcrumbList")) {
          errors.push(`[${page}] JSON-LD @graph missing BreadcrumbList on inner page.`);
        }
        if (page === "products.html" && (!types.has("FAQPage") || !types.has("ItemList"))) {
          errors.push(`[${page}] JSON-LD @graph missing FAQPage or ItemList on products page.`);
        }
      } catch (err) {
        errors.push(`[${page}] Invalid JSON-LD syntax: ${err.message}`);
      }
    }
  }
}

for (const requiredDistFile of [
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "llms-full.txt",
  "_headers",
  "assets/site-tailwind.css",
  "downloads/RayFancy-US-118-Series-Catalog.pdf",
  "downloads/RayFancy-B2B-Product-Catalog-Overview.html",
]) {
  if (!(await exists(path.join(dist, requiredDistFile)))) {
    errors.push(`[dist/${requiredDistFile}] Missing required built file.`);
  }
}

if (await exists(path.join(dist, "robots.txt"))) {
  const robots = await readFile(path.join(dist, "robots.txt"), "utf8");
  for (const bot of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
    if (!robots.includes(`User-agent: ${bot}`)) {
      errors.push(`[robots.txt] Missing explicit GEO crawl policy for ${bot}.`);
    }
  }
  if (!robots.includes(`Sitemap: ${BASE_URL}/sitemap.xml`)) {
    errors.push("[robots.txt] Missing Sitemap declaration.");
  }
}

const errorPage = await readFile(path.join(dist, "404.html"), "utf8");
if (!errorPage.includes('content="noindex,follow"') || !errorPage.includes('href="/products"')) {
  errors.push("[404.html] Missing noindex or catalog navigation.");
}
if (await exists(path.join(dist, "sitemap.xml"))) {
  const sitemap = await readFile(path.join(dist, "sitemap.xml"), "utf8");
  const urlCount = [...sitemap.matchAll(/<loc>/g)].length;
  const lastmodCount = [...sitemap.matchAll(/<lastmod>/g)].length;
  if (urlCount !== PAGES.length || lastmodCount !== PAGES.length) {
    errors.push(`[sitemap.xml] Expected ${PAGES.length} <loc> and <lastmod> tags, got ${urlCount}/${lastmodCount}.`);
  }
}

console.log("=== RayFancy Full-Site SEO, GEO, UX & Performance Audit Gate ===");
console.log(`Audited Pages  : ${PAGES.length}`);
console.log(`Built Artifacts: robots.txt, sitemap.xml, llms.txt, llms-full.txt, _headers, site-tailwind.css, Printable Catalog`);
console.log(`Errors         : ${errors.length}`);
console.log(`Warnings       : ${warnings.length}`);

for (const w of warnings) console.warn(`  WARN: ${w}`);
for (const e of errors) console.error(`  FAIL: ${e}`);

if (errors.length > 0) {
  process.exit(1);
}
console.log("Audit passed (100% of SEO, GEO, Conversion & Performance checks green).");
