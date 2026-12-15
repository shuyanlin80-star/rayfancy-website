// UX, B2B Conversion, Live Filtering & 13-SKU Product Integration Module (P0 + P1 + P3 Catalog)

export function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function inquiryUrl(product, type = "", lang = "en") {
  const params = new URLSearchParams();
  if (product) params.set("product", product);
  if (type) params.set("type", type);
  if (lang === "es") params.set("lang", "es");
  return `/contact?${params.toString()}#trade-inquiry`;
}

// 0. Homepage Factory-First Hero Snapshot + 6-Workshop Photo Showcase + Clickable 118 Collection Cards
export function upgradeHomepageFactoryAndCollections(html, contact) {
  const heroWithFactoryBar = `<!-- Hero Section with Immediate First-Screen Wenzhou Factory Snapshot -->
<section class="relative min-h-[780px] flex flex-col justify-between overflow-hidden">
<div class="absolute inset-0 z-0 bg-[#f4f4f2]">
<img fetchpriority="high" loading="eager" decoding="async" alt="RayFancy A8 Series frameless wall switch macro detail" class="rayfancy-hero-bg w-full h-full object-cover" src="/assets/optimized/products/product-macro-hero.jpg"/>
<div class="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-surface/10"></div>
</div>

<div class="relative z-10 max-w-container-max mx-auto px-margin-desktop w-full pt-24 pb-16 my-auto">
<div class="max-w-2xl rayfancy-hero-copy rayfancy-home-hero-copy">
<span class="inline-block font-label-caps text-label-caps text-heritage-gold mb-5 tracking-[0.2em] uppercase">WENZHOU FACTORY-DIRECT MANUFACTURER · US STANDARD 118</span>
<h1 class="font-display-lg text-display-lg md:text-[76px] mb-6 leading-tight">118 Wall Switches<br/>and Sockets</h1>
<p class="font-body-lg text-body-lg text-slate-gray mb-8 max-w-xl">
Manufactured at our Binhai Industrial Zone facility in Wenzhou, China: in-house mold tooling, Haitian CNC injection, copper-alloy stamping, and 8-step quality inspection for US Standard 118 switches, 15A/125V sockets, and SKD/OEM orders.
</p>
<div class="flex flex-col sm:flex-row gap-4 mb-5">
<a class="bg-obsidian-black text-white font-label-caps text-label-caps px-8 py-5 hover:bg-heritage-gold transition-all duration-300 text-center" href="/products">Explore 118 Product Catalog</a>
<a class="border border-obsidian-black bg-white/75 text-primary font-label-caps text-label-caps px-8 py-5 hover:bg-white transition-all duration-300 text-center" href="#wenzhou-factory">Inspect Our Wenzhou Factory ↓</a>
</div>
<p class="text-xs text-slate-gray">Need offline specs? <a class="font-semibold text-obsidian-black underline hover:text-heritage-gold" href="/downloads/RayFancy-US-118-Series-Catalog.pdf" target="_blank" rel="noopener">Download Official 7-Page 118 Catalog (PDF) →</a></p>
</div>
</div>

<!-- Docked First-Screen Factory Credentials Bar -->
<div class="relative z-10 bg-primary text-white border-t-2 border-heritage-gold">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
<div class="border-l-2 border-heritage-gold pl-4">
<p class="font-label-caps text-[10px] tracking-[0.2em] uppercase text-heritage-gold mb-1">MANUFACTURING BASE</p>
<p class="font-headline-md text-base font-semibold text-white">Wenzhou, Zhejiang, CN</p>
<p class="text-xs text-on-primary-container mt-0.5">Binhai Industrial Zone Direct Factory</p>
</div>
<div class="border-l-2 border-heritage-gold pl-4">
<p class="font-label-caps text-[10px] tracking-[0.2em] uppercase text-heritage-gold mb-1">IN-HOUSE WORKSHOPS</p>
<p class="font-headline-md text-base font-semibold text-white">Tooling · Stamping · Injection</p>
<p class="text-xs text-on-primary-container mt-0.5">Plus Multi-Line Assembly &amp; OEM Packing</p>
</div>
<div class="border-l-2 border-heritage-gold pl-4">
<p class="font-label-caps text-[10px] tracking-[0.2em] uppercase text-heritage-gold mb-1">CORE EXPORT SYSTEM</p>
<p class="font-headline-md text-base font-semibold text-white">US Standard 118 (15A/125V)</p>
<p class="text-xs text-on-primary-container mt-0.5">A8 · 118 A6 · A5 USB-C · A2 Metal &amp; SKD</p>
</div>
<div class="border-l-2 border-heritage-gold pl-4">
<p class="font-label-caps text-[10px] tracking-[0.2em] uppercase text-heritage-gold mb-1">QUALITY &amp; PRIVATE LABEL</p>
<p class="font-headline-md text-base font-semibold text-white">8-Step Inspection &amp; OEM</p>
<p class="text-xs text-on-primary-container mt-0.5">In-House Lab · Samples · Custom Cartons</p>
</div>
</div>
</div>
</section>`;

  const factoryShowcaseSection = `<!-- Inside Our Wenzhou Factory: Visual Workshop & QC Showcase -->
<section id="wenzhou-factory" class="py-section-gap bg-surface rayfancy-edge-section">
<div class="max-w-container-max mx-auto px-margin-desktop">
<div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
<div class="max-w-2xl">
<span class="font-label-caps text-label-caps text-heritage-gold tracking-[0.2em] uppercase block mb-4">INSIDE OUR WENZHOU MANUFACTURING BASE</span>
<h2 class="font-headline-lg text-headline-lg mb-4">Real Workshops. Direct Factory Control.</h2>
<p class="font-body-md text-body-md text-slate-gray">From steel mold maintenance and high-speed copper stamping to automated Haitian CNC injection molding, lab testing, and export packing, every key stage runs inside our Wenzhou facility.</p>
</div>
<div class="hidden md:block rayfancy-edge-badge">
<span class="rayfancy-edge-kicker">FACTORY DIRECT</span>
<span class="rayfancy-edge-note">Binhai Industrial Zone · Wenzhou, China · OEM &amp; SKD</span>
</div>
</div>

<!-- Row 1: Two Large Primary Production Workshops -->
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
<div class="group bg-white border border-slate-gray/15 overflow-hidden">
<div class="aspect-[16/10] overflow-hidden bg-off-white">
<img loading="lazy" decoding="async" src="/assets/optimized/company/about-injection-202606082240.jpeg" alt="RayFancy Wenzhou automated Haitian CNC injection molding workshop" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
</div>
<div class="p-6 md:p-8">
<span class="font-label-caps text-[11px] tracking-widest uppercase text-heritage-gold block mb-1.5">01 · CNC INJECTION WORKSHOP</span>
<h3 class="font-headline-md text-xl font-semibold text-obsidian-black mb-2">Automated Haitian Injection Molding Lines</h3>
<p class="text-sm text-slate-gray leading-relaxed">Centralized material-feed injection machines molding flame-retardant PC skin panels, curved A6 surrounds, 118 modular frames, and insulated rear housings with repeatable batch precision.</p>
</div>
</div>

<div class="group bg-white border border-slate-gray/15 overflow-hidden">
<div class="aspect-[16/10] overflow-hidden bg-off-white">
<img loading="lazy" decoding="async" src="/assets/optimized/company/about-press-workshop-06e299.jpeg" alt="RayFancy Wenzhou high-speed metal punch press stamping workshop" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
</div>
<div class="p-6 md:p-8">
<span class="font-label-caps text-[11px] tracking-widest uppercase text-heritage-gold block mb-1.5">02 · METAL STAMPING WORKSHOP</span>
<h3 class="font-headline-md text-xl font-semibold text-obsidian-black mb-2">High-Speed Copper &amp; Terminal Stamping</h3>
<p class="text-sm text-slate-gray leading-relaxed">Precision punch presses forming brass terminals and phosphor-bronze socket contacts in-house to maintain firm plug retention and reliable electrical conductivity.</p>
</div>
</div>
</div>

<!-- Row 2: Four Supporting Tooling, Component, QC & Packing Scenes -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
<div class="group bg-white border border-slate-gray/15 overflow-hidden flex flex-col">
<div class="aspect-[4/3] overflow-hidden bg-off-white">
<img loading="lazy" decoding="async" src="/assets/optimized/company/contact-factory-clean-202606082238.jpeg" alt="RayFancy in-house steel injection and stamping mold storage racks" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
</div>
<div class="p-5 flex-1">
<span class="font-label-caps text-[10px] tracking-widest uppercase text-heritage-gold block mb-1">03 · MOLD &amp; TOOLING</span>
<h3 class="font-headline-md text-base font-semibold text-obsidian-black mb-1.5">In-House Mold Warehouse</h3>
<p class="text-xs text-slate-gray leading-relaxed">Dedicated tooling sets for A8, A6, A5, A2, and 118 SKD modules stored and maintained on site.</p>
</div>
</div>

<div class="group bg-white border border-slate-gray/15 overflow-hidden flex flex-col">
<div class="aspect-[4/3] overflow-hidden bg-off-white">
<img loading="lazy" decoding="async" src="/assets/optimized/company/about-hero-202606082237.jpeg" alt="RayFancy brass screw terminal and switch module assembly line" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
</div>
<div class="p-5 flex-1">
<span class="font-label-caps text-[10px] tracking-widest uppercase text-heritage-gold block mb-1">04 · CONDUCTIVE PARTS</span>
<h3 class="font-headline-md text-base font-semibold text-obsidian-black mb-1.5">Brass Terminals &amp; Contacts</h3>
<p class="text-xs text-slate-gray leading-relaxed">Clean terminal fitting and silver-alloy contact assembly across 15A/125V switches and receptacles.</p>
</div>
</div>

<div class="group bg-white border border-slate-gray/15 overflow-hidden flex flex-col">
<div class="aspect-[4/3] overflow-hidden bg-off-white">
<img loading="lazy" decoding="async" src="/assets/optimized/company/quality-lab-202606082239.jpeg" alt="RayFancy Wenzhou in-house electrical and mechanical quality testing laboratory" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
</div>
<div class="p-5 flex-1">
<span class="font-label-caps text-[10px] tracking-widest uppercase text-heritage-gold block mb-1">05 · TESTING LABORATORY</span>
<h3 class="font-headline-md text-base font-semibold text-obsidian-black mb-1.5">8-Step Quality Inspection</h3>
<p class="text-xs text-slate-gray leading-relaxed">In-house test chambers verifying switch feel, electrical function, heat endurance, and terminal fit.</p>
</div>
</div>

<div class="group bg-white border border-slate-gray/15 overflow-hidden flex flex-col">
<div class="aspect-[4/3] overflow-hidden bg-off-white">
<img loading="lazy" decoding="async" src="/assets/optimized/company/about-assembly-workshop-202606082243.jpeg" alt="RayFancy multi-line switch assembly and OEM carton packaging workshop" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
</div>
<div class="p-5 flex-1">
<span class="font-label-caps text-[10px] tracking-widest uppercase text-heritage-gold block mb-1">06 · ASSEMBLY &amp; PACKING</span>
<h3 class="font-headline-md text-base font-semibold text-obsidian-black mb-1.5">OEM Branding &amp; Export Packing</h3>
<p class="text-xs text-slate-gray leading-relaxed">Uniformed packing lines coordinating custom logos, color inner boxes, SKD kits, and master cartons.</p>
</div>
</div>
</div>

<!-- Direct Factory Verification Links -->
<div class="mt-10 pt-8 border-t border-slate-gray/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<p class="text-sm text-slate-gray"><strong class="text-obsidian-black">Factory Address:</strong> ${esc(contact.address)} · Direct WhatsApp: <a class="underline text-obsidian-black hover:text-heritage-gold" href="${esc(contact.whatsapp1)}" target="_blank" rel="noopener">${esc(contact.phone1)}</a></p>
<div class="flex flex-wrap items-center gap-6">
<a href="/about" class="font-label-caps text-xs tracking-widest uppercase text-obsidian-black border-b-2 border-heritage-gold pb-1 hover:text-heritage-gold transition-colors">Full Factory Profile →</a>
<a href="/quality" class="font-label-caps text-xs tracking-widest uppercase text-obsidian-black border-b-2 border-heritage-gold pb-1 hover:text-heritage-gold transition-colors">8-Step QC Workflow →</a>
</div>
</div>
</div>
</section>`;

  const upgradedCollectionsSection = `<!-- Collections Preview: Linked Directly to Verified 118 Product Chapters -->
<section class="bg-off-white py-section-gap">
<div class="max-w-container-max mx-auto px-margin-desktop">
<div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
<div>
<span class="font-label-caps text-label-caps text-heritage-gold tracking-[0.2em] uppercase block mb-3">US STANDARD 118 MODULAR LINEUP</span>
<h2 class="font-headline-lg text-headline-lg mb-2">Core Product Collections</h2>
<p class="font-body-md text-body-md text-slate-gray max-w-2xl">Four coordinated 118 architectural series (45 verified models), separate SKD frames and snap-in inserts, plus container-consolidation electrical accessories.</p>
</div>
<a href="/products" class="inline-block bg-obsidian-black text-white px-7 py-4 font-label-caps text-xs tracking-widest uppercase hover:bg-heritage-gold transition-colors shrink-0">View All 48 Models →</a>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
<a href="/products#series-a8" class="group bg-white border border-slate-gray/15 p-5 flex flex-col justify-between hover:border-heritage-gold transition-colors block">
<div>
<div class="relative aspect-[4/3] overflow-hidden mb-5 bg-off-white">
<img alt="RayFancy A8 Series frameless gray 118 wall switch installed on wall" loading="lazy" decoding="async" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="/assets/optimized/products/silver-switch-hero.jpg"/>
</div>
<span class="font-label-caps text-[10px] tracking-widest uppercase text-heritage-gold block mb-1">SERIES 01 &amp; 02 · W / G / S / B / D</span>
<h3 class="font-headline-md text-lg font-semibold text-obsidian-black mb-2">A8 Frameless &amp; 118 A6 Classic</h3>
<p class="text-xs text-slate-gray leading-relaxed mb-4">27 high-turnover switches, 15A/125V 3-pole &amp; universal MF outlets, Dual USB sockets, RJ45, TV, and dimmers.</p>
</div>
<span class="flex items-center gap-2 text-obsidian-black group-hover:text-heritage-gold font-label-caps text-xs tracking-wider uppercase">Browse Series →</span>
</a>

<a href="/products#series-a5" class="group bg-white border border-slate-gray/15 p-5 flex flex-col justify-between hover:border-heritage-gold transition-colors block">
<div>
<div class="relative aspect-[4/3] overflow-hidden mb-5 bg-off-white">
<img alt="RayFancy A5 Series slim flat gray 2-gang wall switch" loading="lazy" decoding="async" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="/assets/optimized/products/power-strip-switch.jpg"/>
</div>
<span class="font-label-caps text-[10px] tracking-widest uppercase text-heritage-gold block mb-1">SERIES 03 · WHITE &amp; GRAY</span>
<h3 class="font-headline-md text-lg font-semibold text-obsidian-black mb-2">A5 Slim Flat (USB-A + Type-C)</h3>
<p class="text-xs text-slate-gray leading-relaxed mb-4">A5-[X]-18 pairs a slim, flat faceplate with two outlets, one USB-A port and one USB-C port.</p>
</div>
<span class="flex items-center gap-2 text-obsidian-black group-hover:text-heritage-gold font-label-caps text-xs tracking-wider uppercase">Browse A5 Series →</span>
</a>

<a href="/products#series-a2" class="group bg-white border border-slate-gray/15 p-5 flex flex-col justify-between hover:border-heritage-gold transition-colors block">
<div>
<div class="relative aspect-[4/3] overflow-hidden mb-5 bg-off-white">
<img alt="RayFancy A2 Series brushed metallic gray switch and 3-pole US socket" loading="lazy" decoding="async" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="/assets/optimized/products/contact-reliability-closeup-202606080001.jpeg"/>
</div>
<span class="font-label-caps text-[10px] tracking-widest uppercase text-heritage-gold block mb-1">SERIES 04 · BRUSHED METAL A2-G</span>
<h3 class="font-headline-md text-lg font-semibold text-obsidian-black mb-2">A2 Brushed Metal Series</h3>
<p class="text-xs text-slate-gray leading-relaxed mb-4">Wear-resistant wire-drawing metallic gray faceplates across switches, 3-pole sockets, and USB Type-C modules.</p>
</div>
<span class="flex items-center gap-2 text-obsidian-black group-hover:text-heritage-gold font-label-caps text-xs tracking-wider uppercase">Browse A2 Metal →</span>
</a>

<a href="/products#modular-118-system" class="group bg-white border border-slate-gray/15 p-5 flex flex-col justify-between hover:border-heritage-gold transition-colors block">
<div>
<div class="relative aspect-[4/3] overflow-hidden mb-5 bg-off-white">
<img alt="RayFancy 118 modular series lineup featuring A8, A6, A5, and A2 switches and 3-pole US sockets" loading="lazy" decoding="async" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="/assets/optimized/products/a6-thailand-socket.jpg"/>
</div>
<span class="font-label-caps text-[10px] tracking-widest uppercase text-heritage-gold block mb-1">SERIES 05 · SKD &amp; ADD-ONS</span>
<h3 class="font-headline-md text-lg font-semibold text-obsidian-black mb-2">118 SKD Frames &amp; Modules</h3>
<p class="text-xs text-slate-gray leading-relaxed mb-4">Separate A6/A8 face frames, [W/G/B/D]118-01~37 snap-in inserts for local SKD assembly, and NEMA/E27 hardware.</p>
</div>
<span class="flex items-center gap-2 text-obsidian-black group-hover:text-heritage-gold font-label-caps text-xs tracking-wider uppercase">View SKD System →</span>
</a>
</div>
</div>
</section>`;

  let next = html;

  if (!/<!-- Hero Section -->[\s\S]*?<\/section>/.test(next)) {
    throw new Error("Could not locate Homepage Hero Section to upgrade.");
  }
  next = next.replace(/<!-- Hero Section -->[\s\S]*?<\/section>/, heroWithFactoryBar);

  if (!/<!-- Brand Identity: The RayFancy Edge -->[\s\S]*?<\/section>/.test(next)) {
    throw new Error("Could not locate Homepage RayFancy Edge section to upgrade.");
  }
  next = next.replace(/<!-- Brand Identity: The RayFancy Edge -->[\s\S]*?<\/section>/, factoryShowcaseSection);

  if (!/<!-- Collections Preview -->[\s\S]*?<\/section>/.test(next)) {
    throw new Error("Could not locate Homepage Collections Preview section to upgrade.");
  }
  next = next.replace(/<!-- Collections Preview -->[\s\S]*?<\/section>/, upgradedCollectionsSection);

  // Upgrade Technical Authority Block CTA to point directly to Official 7-Page PDF Catalog
  next = next.replace(
    /<a class="inline-flex items-center gap-4 font-label-caps text-label-caps text-white group" href="\/contact(?:\.html)?">[\s\S]*?<\/a>/,
    `<div class="flex flex-wrap items-center gap-6">
<a class="inline-flex items-center gap-3 font-label-caps text-label-caps text-white hover:text-heritage-gold transition-colors" href="/downloads/RayFancy-US-118-Series-Catalog.pdf" target="_blank" rel="noopener">Download 118 PDF Catalog →</a>
<a class="inline-flex items-center gap-2 font-label-caps text-xs text-heritage-gold underline hover:text-white transition-colors" href="/resources">Resource Center</a>
</div>`
  );

  return next;
}

// 1. P0: Fix Homepage fake mailto form -> real Cloudflare /api/inquiry + Turnstile submission
export function upgradeHomeInquiryForm(html, contact) {
  const realHomeForm = `<form id="home-trade-inquiry" action="/api/inquiry" method="post" novalidate class="grid grid-cols-1 md:grid-cols-2 gap-10">
<div class="space-y-10">
<div>
<label for="home-full-name" class="font-label-caps text-label-caps block mb-2">FULL NAME *</label>
<input id="home-full-name" name="full_name" required class="w-full border-b-2 border-primary-container/20 py-3 bg-transparent focus:border-heritage-gold transition-colors outline-none font-body-md" placeholder="Enter your name" type="text"/>
</div>
<div>
<label for="home-email" class="font-label-caps text-label-caps block mb-2">COMPANY EMAIL *</label>
<input id="home-email" name="email" required class="w-full border-b-2 border-primary-container/20 py-3 bg-transparent focus:border-heritage-gold transition-colors outline-none font-body-md" placeholder="name@company.com" type="email"/>
</div>
<div>
<label for="home-company" class="font-label-caps text-label-caps block mb-2">FIRM / COMPANY</label>
<input id="home-company" name="company" class="w-full border-b-2 border-primary-container/20 py-3 bg-transparent focus:border-heritage-gold transition-colors outline-none font-body-md" placeholder="Distributor / Contractor / Brand Owner" type="text"/>
</div>
</div>
<div class="space-y-8">
<div>
<label for="home-inquiry-type" class="font-label-caps text-label-caps block mb-2">INTEREST AREA</label>
<select id="home-inquiry-type" name="inquiry_type" class="w-full border-b-2 border-primary-container/20 py-3 bg-transparent focus:border-heritage-gold transition-colors outline-none font-body-md">
<option value="B2B Catalog Request">B2B Catalog Request</option>
<option value="OEM Packaging Inquiry">OEM Packaging Inquiry</option>
<option value="Product Documentation Request">Product Documentation Request</option>
<option value="Bulk Order Discussion">Bulk Order Discussion</option>
</select>
</div>
<div>
<label for="home-message" class="font-label-caps text-label-caps block mb-2">PROJECT DESCRIPTION *</label>
<textarea id="home-message" name="message" required class="w-full border-b-2 border-primary-container/20 py-3 bg-transparent focus:border-heritage-gold transition-colors outline-none font-body-md resize-none" placeholder="Tell us your product type, target market, quantity, and packaging needs" rows="3"></textarea>
</div>
<input type="hidden" name="source_page" value="/">
<div class="rayfancy-contact-turnstile" data-home-turnstile></div>
<p class="rayfancy-inquiry-status" data-home-inquiry-status aria-live="polite"></p>
<button type="submit" data-track-event="home_inquiry_submit" class="w-full bg-primary text-white font-label-caps text-label-caps py-5 hover:bg-heritage-gold transition-all duration-300 rayfancy-submit-button cursor-pointer">Submit Trade Inquiry</button>
<p class="text-xs text-slate-gray">Direct trade desk: <a class="underline hover:text-heritage-gold" href="mailto:${esc(contact.email)}">${esc(contact.email)}</a> · <a class="underline hover:text-heritage-gold" href="${esc(contact.whatsapp1)}" target="_blank" rel="noopener">WhatsApp ${esc(contact.phone1)}</a></p>
</div>
</form>
<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" async defer></script>
<script>
(function () {
  const form = document.querySelector('#home-trade-inquiry');
  const statusBox = document.querySelector('[data-home-inquiry-status]');
  const turnstileBox = document.querySelector('[data-home-turnstile]');
  let widgetId = null;

  function setStatus(msg, state) {
    if (!statusBox) return;
    statusBox.textContent = msg;
    statusBox.setAttribute('data-state', state || 'info');
  }

  function mountTurnstile(siteKey) {
    if (!turnstileBox || !window.turnstile || !siteKey) return;
    widgetId = window.turnstile.render(turnstileBox, {
      sitekey: siteKey,
      callback: function () { setStatus('', 'idle'); }
    });
  }

  async function initHomeInquiry() {
    try {
      const res = await fetch('/api/inquiry', { headers: { Accept: 'application/json' } });
      if (!res.ok) return;
      const cfg = await res.json();
      if (window.turnstile) mountTurnstile(cfg.turnstileSiteKey);
      else window.addEventListener('load', function () { mountTurnstile(cfg.turnstileSiteKey); });
    } catch (_) {
      // Offline / local static preview graceful fallback
    }
  }

  if (form) {
    initHomeInquiry();
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const token = form.querySelector('[name="cf-turnstile-response"]')?.value;
      if (!token) {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
          setStatus('Local static preview mode: Cloudflare Turnstile & /api/inquiry run on the deployed site. Please test live submission on www.rayfancy-pro.com.', 'info');
        } else {
          setStatus('Please complete the security check above, or use our Contact page / WhatsApp directly.', 'error');
        }
        return;
      }
      const btn = form.querySelector('button[type="submit"]');
      const prev = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'SENDING...'; }
      setStatus('Sending your inquiry...', 'info');
      try {
        const data = new FormData(form);
        data.set('source_page', window.rfInquiryPage?.() || window.location.pathname || '/');
        const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
        const body = await res.json().catch(function () { return {}; });
        if (!res.ok) throw new Error(body.error || 'Submission failed. Please try again.');
        form.reset();
        if (window.turnstile && widgetId !== null) window.turnstile.reset(widgetId);
        setStatus('Thank you. Your inquiry has been recorded and our Wenzhou export team will reply by email or WhatsApp.', 'success');
      } catch (err) {
        setStatus(err.message || 'Could not submit right now. Please email rayfancycn@gmail.com directly.', 'error');
        if (window.turnstile && widgetId !== null) window.turnstile.reset(widgetId);
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = prev; }
      }
    });
  }
})();
</script>`;

  let next = html.replace(
    "</style>",
    `\n  .rayfancy-contact-turnstile{min-height:65px;display:flex;align-items:center;}\n  .rayfancy-inquiry-status{min-height:22px;font-size:14px;line-height:1.5;color:#536271;}\n  .rayfancy-inquiry-status[data-state="success"]{color:#1f7a45;font-weight:600;}\n  .rayfancy-inquiry-status[data-state="error"]{color:#b42318;}\n  #home-trade-inquiry button[disabled]{opacity:.7;cursor:not-allowed;}\n</style>`
  );

  if (!/<form class="grid grid-cols-1 md:grid-cols-2 gap-10">[\s\S]*?<\/form>/.test(next)) {
    throw new Error("Could not locate homepage trade inquiry form to upgrade.");
  }
  return next.replace(/<form class="grid grid-cols-1 md:grid-cols-2 gap-10">[\s\S]*?<\/form>/, realHomeForm);
}

// 1b. Quality Page Cleanup: Remove AI prompt note, swap British BS1363 socket photo, and replace risky CE/UL/ISO circles with honest QC & Order Doc pillars
export function upgradeQualityPage(html) {
  return html
    // Remove accidental AI prompt note left in body copy
    .replace(
      /The core checks focus on switch endurance, material safety, and conductive parts\. Background images show the related test scene so the section feels more concrete and premium\./,
      "Core laboratory and workshop checks cover mechanical actuation endurance, flame-retardant polycarbonate housings, and copper-alloy conductive terminals across our US Standard 118 series."
    )
    // Swap British BS1363 socket test photo with authentic brass terminal & switch mechanism inspection photo
    .replace(
      /src="\/assets\/(?:optimized\/)?company\/click-cycle-test-202606082234\.jpeg"\s+alt="Switch click cycle testing"/,
      'src="/assets/optimized/company/about-hero-202606082237.jpeg" alt="RayFancy brass screw terminal and switch mechanism inspection"'
    )
    // Replace CE / UL / NOTE / ISO 9001:2015 badge circles with compliant, accurate B2B Quality & Order Documentation pillars
    .replace(
      /<div class="grid grid-cols-2 md:grid-cols-4 gap-12 items-center">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>\s*<!-- Factory Tour Invitation -->/,
      `<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 items-start">
<div class="flex flex-col items-center">
<div class="w-24 h-24 mb-6 flex items-center justify-center border border-heritage-gold/50 rounded-full bg-off-white rayfancy-doc-icon">
<span class="font-bold text-sm tracking-widest text-obsidian-black">SAMPLE</span>
</div>
<h3 class="font-label-caps text-label-caps mb-2">SAMPLE CONFIRMATION</h3>
<p class="text-xs text-secondary px-3 leading-relaxed">Physical 118 switch and socket samples are supplied to confirm panel color, click feel, and terminal structure before production.</p>
</div>
<div class="flex flex-col items-center">
<div class="w-24 h-24 mb-6 flex items-center justify-center border border-heritage-gold/50 rounded-full bg-off-white rayfancy-doc-icon">
<span class="font-bold text-sm tracking-widest text-obsidian-black">8-STEP</span>
</div>
<h3 class="font-label-caps text-label-caps mb-2">BATCH QC WORKFLOW</h3>
<p class="text-xs text-secondary px-3 leading-relaxed">Every production run follows our 8-step check from incoming raw parts and terminal fit to random pre-shipment inspection.</p>
</div>
<div class="flex flex-col items-center">
<div class="w-24 h-24 mb-6 flex items-center justify-center border border-heritage-gold/50 rounded-full bg-off-white rayfancy-doc-icon">
<span class="font-bold text-sm tracking-widest text-obsidian-black">SPEC</span>
</div>
<h3 class="font-label-caps text-label-caps mb-2">MODEL &amp; MATERIAL NOTES</h3>
<p class="text-xs text-secondary px-3 leading-relaxed">PC housing, copper-alloy contact, wiring diagram, and 15A/125V specification notes prepared according to confirmed SKU list.</p>
</div>
<div class="flex flex-col items-center">
<div class="w-24 h-24 mb-6 flex items-center justify-center border border-heritage-gold/50 rounded-full bg-off-white rayfancy-doc-icon">
<span class="font-bold text-sm tracking-widest text-obsidian-black">OEM</span>
</div>
<h3 class="font-label-caps text-label-caps mb-2">PACKAGING &amp; MARKET DOCS</h3>
<p class="text-xs text-secondary px-3 leading-relaxed">Custom logo print, inner-box barcodes, master-carton marks, and destination-market paperwork reviewed prior to order confirmation.</p>
</div>
</div>
</div>
</section>
<!-- Factory Tour Invitation -->`
    )
    // Pre-fill factory call CTA
    .replace(
      /<a class="bg-heritage-gold text-white px-8 py-4 font-label-caps text-label-caps hover:bg-on-tertiary-container transition-all" href="\/contact(?:\.html)?">REQUEST FACTORY CALL<\/a>/,
      `<a class="bg-heritage-gold text-white px-8 py-4 font-label-caps text-label-caps hover:bg-on-tertiary-container transition-all" href="${inquiryUrl("Wenzhou Factory Video Walk-Through & QC Review", "Product Documentation Request")}">REQUEST FACTORY CALL</a>`
    );
}

// 2. P0 + P1: Upgrade Contact page dead button + remove top 80px gap + fix garbled row + 118 hero photo + trade placeholders + URL query prefill
export function upgradeContactPageConversion(html) {
  let next = html
    // Remove extra 80px gray gap below sticky navbar
    .replace(/<main class="pt-20">/, "<main>")
    // Swap 86-type square switch hero photo with authentic US Standard 118 switch + 3-pole socket architectural scene
    .replace(
      /src="\/assets\/(?:optimized\/)?products\/contact-hero-premium-202606072358\.jpeg"/,
      'src="/assets/optimized/products/premium-architectural-202606080000.jpeg"'
    )
    .replace(
      /<button class="w-full bg-heritage-gold text-on-tertiary py-4 font-label-caps text-label-caps hover:bg-primary transition-colors duration-300">REQUEST BY EMAIL<\/button>/,
      `<a href="/downloads/RayFancy-US-118-Series-Catalog.pdf" target="_blank" rel="noopener" data-track-event="catalog_pdf_open" class="block text-center w-full bg-heritage-gold text-on-tertiary py-4 font-label-caps text-label-caps hover:bg-primary transition-colors duration-300">DOWNLOAD 118 CATALOG (PDF)</a>
<a href="#trade-inquiry" data-prefill-product="US Standard 118 Catalog &amp; Quotation" data-prefill-type="Bulk Order Inquiry" class="block mt-3 text-center font-label-caps text-xs underline text-primary hover:text-heritage-gold">Or request custom series quotation in form →</a>`
    )
    // Upgrade trade-relevant form placeholders
    .replace(/placeholder="Johnathan Doe"/, 'placeholder="Your Name"')
    .replace(/placeholder="Aethelred Architecture"/, 'placeholder="Importer / Distributor / Electrical Contractor"')
    .replace(/placeholder="j\.doe@example\.com"/, 'placeholder="purchasing@company.com"')
    .replace(/placeholder="United States"/, 'placeholder="Mexico / Colombia / Panama / USA"')
    .replace(/placeholder="500 pcs \/ trial order"/, 'placeholder="e.g. 3,000 pcs / mixed 118 SKUs"')
    .replace(
      /placeholder="Wall switches, sockets, plugs, OEM packaging\.\.\."/,
      'placeholder="e.g. A8-W-01, A6-W-16, A5 USB-C, or 118 SKD frames &amp; modules"'
    )
    // Fix garbled machine-replaced spec rows ("CUSTOMIZATION PERIOD: Logo / Packaging Mechanical")
    .replace(
      /<span class="font-label-md text-label-md text-on-primary-container">MAIN SUPPLY<\/span>\s*<span class="font-body-md text-body-md text-off-white">Switches \/ Sockets \/ Accessories<\/span>/,
      `<span class="font-label-md text-label-md text-on-primary-container">MAIN SUPPLY</span>\n<span class="font-body-md text-body-md text-off-white">US Standard 118 Switches, 15A/125V Sockets &amp; SKD</span>`
    )
    .replace(
      /<span class="font-label-md text-label-md text-on-primary-container">(?:CUSTOMIZATION PERIOD|SUPPORT)<\/span>\s*<span class="font-body-md text-body-md text-off-white">(?:Logo \/ Packaging Mechanical|OEM Logo \/ Packaging)<\/span>/,
      `<span class="font-label-md text-label-md text-on-primary-container">OEM &amp; SKD SUPPORT</span>\n<span class="font-body-md text-body-md text-off-white">Custom Logo, Inner Box, Carton &amp; Separate SKD Parts</span>`
    );

  const prefillScript = `<script>
(function () {
  const form = document.querySelector('#trade-inquiry');
  if (!form) return;
  const productInput = form.querySelector('[name="product_interest"]');
  const typeSelect = form.querySelector('[name="inquiry_type"]');
  const messageInput = form.querySelector('[name="message"]');
  const nameInput = form.querySelector('[name="full_name"]');

  function applyPrefill(product, type, shouldFocus) {
    if (product && productInput) {
      productInput.value = product;
      let badge = document.querySelector('#rayfancy-prefill-banner');
      if (!badge) {
        badge = document.createElement('div');
        badge.id = 'rayfancy-prefill-banner';
        badge.className = 'p-4 bg-off-white border-l-4 border-heritage-gold text-sm text-obsidian-black';
        form.prepend(badge);
      }
      badge.textContent = form.lang === 'es'
        ? 'Modelo seleccionado: ' + product + '. Indique el mercado de destino y la cantidad estimada.'
        : 'Selected inquiry item: ' + product + ' - share your target market and quantity below.';
    }
    if (type && typeSelect) {
      for (const opt of typeSelect.options) {
        if (opt.text.toLowerCase().includes(type.toLowerCase()) || opt.value.toLowerCase().includes(type.toLowerCase())) {
          typeSelect.value = opt.value || opt.text;
          break;
        }
      }
    }
    if (shouldFocus && nameInput) {
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { nameInput.focus(); }, 350);
    }
  }

  const params = new URLSearchParams(window.location.search);
  const qProduct = params.get('product');
  const qType = params.get('type');
  if (qProduct || qType) {
    applyPrefill(qProduct, qType, false);
  }

  document.querySelectorAll('[data-prefill-product]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      applyPrefill(el.getAttribute('data-prefill-product'), el.getAttribute('data-prefill-type'), true);
    });
  });

  if (form.lang !== 'es' && messageInput && !messageInput.placeholder.includes('market')) {
    messageInput.placeholder = 'Share target country/standard, socket or switch series, finish, OEM packaging need, and quantity plan.';
  }
})();
</script>`;

  return next.replace("</body>", `${prefillScript}\n</body>`);
}

// 3. P0: Upgrade About page (remove top 80px gap, fix workshop captions, fix touchscreen leftover & mismatched spec rows)
export function upgradeAboutPageButtons(html) {
  return html
    // Remove extra 80px gray gap below sticky navbar
    .replace(/<main class="mt-20">/, "<main>")
    // Replace leftover touchscreen click-frequency sentence under Long-Term Cooperation
    .replace(
      /The "click" of a RayFancy switch is tuned to a specific frequency—providing sensory confirmation that is missing from touchscreens\./,
      "Stable mold tooling, consistent batch finishes, and clear export packing help regional distributors and OEM partners place repeat orders with confidence."
    )
    // Align 3 workshop titles & captions accurately with the actual workshop photographs
    .replace(
      /<h3 class="font-headline-md text-headline-md text-white mb-2">COPPER PARTS<\/h3>\s*<p class="text-white\/80 font-body-md">Conductive components and electrical accessory details for product supply\.<\/p>/,
      `<h3 class="font-headline-md text-headline-md text-white mb-2">METAL STAMPING WORKSHOP</h3>\n<p class="text-white/80 font-body-md">High-speed punch presses forming brass terminals and phosphor-bronze socket contacts in-house.</p>`
    )
    .replace(
      /<h3 class="font-headline-md text-headline-md text-white mb-2">INJECTION WORKSHOP<\/h3>\s*<p class="text-white\/80 font-body-md">Manufacturing scenes that support repeatable production and order fulfillment\.<\/p>/,
      `<h3 class="font-headline-md text-headline-md text-white mb-2">CNC INJECTION WORKSHOP</h3>\n<p class="text-white/80 font-body-md">Automated Haitian injection lines molding PC skin panels, curved A6 surrounds, and insulated 118 housings.</p>`
    )
    .replace(
      /<h3 class="font-headline-md text-headline-md text-white mb-2">PACKING WORKSHOP<\/h3>\s*<p class="text-white\/80 font-body-md">Packaging coordination for distributors and OEM-style supply\.<\/p>/,
      `<h3 class="font-headline-md text-headline-md text-white mb-2">ASSEMBLY &amp; OEM PACKING</h3>\n<p class="text-white/80 font-body-md">Multi-line assembly, function checks, custom logo printing, inner boxes, and export master cartons.</p>`
    )
    // Fix mismatched spec list labels & values on bottom highlight card
    .replace(
      /<ul class="space-y-4 mb-12 rayfancy-about-spec-list">[\s\S]*?<\/ul>/,
      `<ul class="space-y-4 mb-12 rayfancy-about-spec-list">
<li class="flex justify-between border-b border-slate-gray/10 pb-2">
<span class="font-label-md text-label-md uppercase text-slate-gray">Core System</span>
<span class="font-body-md text-body-md">US Standard 118 (15A / 125V)</span>
</li>
<li class="flex justify-between border-b border-slate-gray/10 pb-2">
<span class="font-label-md text-label-md uppercase text-slate-gray">Series Lineup</span>
<span class="font-body-md text-body-md">A8 · 118 A6 · A5 USB-C · A2 Metal</span>
</li>
<li class="flex justify-between border-b border-slate-gray/10 pb-2">
<span class="font-label-md text-label-md uppercase text-slate-gray">Supply &amp; Branding</span>
<span class="font-body-md text-body-md">Complete Units, SKD Parts &amp; OEM Cartons</span>
</li>
</ul>`
    )
    .replace(
      /<button class="bg-obsidian-black text-white px-10 py-4 font-label-caps text-label-caps tracking-\[0\.2em\] hover:bg-heritage-gold transition-colors duration-300">\s*VIEW SPECS\s*<\/button>/,
      `<a href="/products#verified-models" class="inline-block bg-obsidian-black text-white px-10 py-4 font-label-caps text-label-caps tracking-[0.2em] hover:bg-heritage-gold transition-colors duration-300">VIEW 118 SERIES CATALOG</a>`
    );
}

// 4. P0: Upgrade Projects page with authentic 118 B2B Supply Scenarios, 118 photos, PDF spec button & accurate 118 spec table
export function upgradeProjectsPageFilters(html) {
  const authenticProjectsGallery = `<!-- Featured Project Gallery -->
<section class="py-section-gap">
<div class="max-w-container-max mx-auto px-margin-desktop">
<div class="grid grid-cols-1 md:grid-cols-12 gap-y-24 gap-x-12">
<!-- Scenario 1: Hospitality -->
<div data-project-sector="hospitality" class="md:col-span-12 group">
<div class="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
<div class="lg:col-span-8 overflow-hidden bg-off-white">
<img alt="RayFancy A8 Series champagne gold 118 frameless wall switch installed in hotel suite" loading="lazy" decoding="async" class="project-image w-full h-[500px] object-cover tactile-shadow" src="/assets/optimized/products/projects-luxury-interior-202606080008.jpeg"/>
</div>
<div class="lg:col-span-4 flex flex-col justify-center">
<span class="font-label-caps text-label-caps text-heritage-gold mb-2 rayfancy-projects-category">Hospitality</span>
<h3 class="font-headline-lg text-headline-lg text-primary mb-4 leading-tight">Hotel &amp; Apartment Project Supply</h3>
<p class="font-body-md text-body-md text-secondary mb-6">
Coordinated A8 Frameless PC Skin (White, Gray, Black, Gold) and A2 Brushed Metal 118 switches, 15A/125V universal MF and grounded outlets, bedside USB-A + Type-C chargers, TV, RJ45, and door bell plates matched room by room.
</p>
<a href="${inquiryUrl("Hotel & Apartment Project Supply (A8 / A2 118 Series)", "Bulk Order Inquiry")}" class="inline-flex items-center gap-2 text-primary hover:text-heritage-gold font-label-md text-label-md transition-colors"><span>Inquire Hospitality Supply →</span></a>
</div>
</div>
</div>

<!-- Scenario 2: Commercial & Wholesale Distribution -->
<div data-project-sector="commercial" class="md:col-span-6 group">
<div class="overflow-hidden bg-off-white mb-8">
<img alt="RayFancy US Standard 118 wall switch and 3-pole grounded socket in architectural interior" loading="lazy" decoding="async" class="project-image w-full h-[400px] object-cover tactile-shadow" src="/assets/optimized/products/premium-architectural-202606080000.jpeg"/>
</div>
<span class="font-label-caps text-label-caps text-heritage-gold mb-2 rayfancy-projects-category">Commercial &amp; Wholesale</span>
<h3 class="font-headline-md text-headline-md text-primary mb-4">Hardware Channel &amp; Commercial Supply</h3>
<p class="font-body-md text-body-md text-secondary mb-6">
High-turnover 118 A6 Classic and A5 Slim Flat series covering 1-to-4 gang switches, single, double, and triple 3-pole 15A/125V receptacles, and custom OEM barcode inner boxes for hardware distributors and commercial contractors.
</p>
<a href="${inquiryUrl("Hardware Wholesale & Commercial Supply (118 A6 / A5 Series)", "Bulk Order Inquiry")}" class="inline-block font-label-caps text-xs uppercase tracking-widest text-obsidian-black border-b-2 border-heritage-gold pb-1 hover:text-heritage-gold transition-colors">Inquire Channel Supply →</a>
</div>

<!-- Scenario 3: SKD Assembly & Residential OEM -->
<div data-project-sector="residential" class="md:col-span-6 group mt-0 md:mt-24">
<div class="overflow-hidden bg-off-white mb-8">
<img alt="RayFancy 118 A6 silver wall switch installed in modern residential apartment" loading="lazy" decoding="async" class="project-image w-full h-[400px] object-cover tactile-shadow" src="/assets/optimized/products/premium-architectural-202606080002.jpeg"/>
</div>
<span class="font-label-caps text-label-caps text-heritage-gold mb-2 rayfancy-projects-category">Residential &amp; SKD</span>
<h3 class="font-headline-md text-headline-md text-primary mb-4">118 SKD Modular &amp; OEM Brand Programs</h3>
<p class="font-body-md text-body-md text-secondary mb-6">
Separate supply of A6 and A8 118 face frames (Big, One Midboard, Two Small, Small) and [W/G/B/D]118-01~37 snap-in modules so regional importers can assemble custom residential combinations locally with leaner inventory.
</p>
<a href="${inquiryUrl("118 SKD Modular & Residential OEM Program", "Trade Account Application")}" class="inline-block font-label-caps text-xs uppercase tracking-widest text-obsidian-black border-b-2 border-heritage-gold pb-1 hover:text-heritage-gold transition-colors">Inquire SKD &amp; OEM Program →</a>
</div>
</div>
</div>
</section>`;

  const authenticProjectsSpecs = `<!-- Technical Specification Snippet (US Standard 118 System) -->
<section class="py-24 bg-surface">
<div class="max-w-container-max mx-auto px-margin-desktop">
<div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
<div>
<h4 class="font-label-caps text-label-caps text-heritage-gold mb-4 uppercase">US Standard 118 Architecture</h4>
<h2 class="font-headline-lg text-headline-lg text-primary mb-8">Built for Repeat Supply</h2>
<div class="space-y-6">
<div class="flex justify-between gap-4 border-b border-outline-variant/10 pb-4">
<span class="font-label-md text-label-md text-secondary">Electrical Rating &amp; Format</span>
<span class="font-body-md text-body-md text-primary text-right">15A / 125V · US Standard 118 System</span>
</div>
<div class="flex justify-between gap-4 border-b border-outline-variant/10 pb-4">
<span class="font-label-md text-label-md text-secondary">Panel &amp; Frame Materials</span>
<span class="font-body-md text-body-md text-primary text-right">PC Skin, Curved PC &amp; Brushed Metal (A2-G)</span>
</div>
<div class="flex justify-between gap-4 border-b border-outline-variant/10 pb-4">
<span class="font-label-md text-label-md text-secondary">Conductive Internals</span>
<span class="font-body-md text-body-md text-primary text-right">Stamped Brass Terminals &amp; Phosphor-Bronze</span>
</div>
<div class="flex justify-between gap-4 border-b border-outline-variant/10 pb-4">
<span class="font-label-md text-label-md text-secondary">Supply &amp; Branding Formats</span>
<span class="font-body-md text-body-md text-primary text-right">Assembled Units, SKD Parts &amp; OEM Packaging</span>
</div>
</div>
</div>
<div class="relative group">
<div class="absolute -inset-4 bg-heritage-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
<img alt="RayFancy A2 Series brushed metallic gray switch and 3-pole US grounded socket" loading="lazy" decoding="async" class="relative z-10 w-full h-[400px] object-cover shadow-2xl" src="/assets/optimized/products/contact-reliability-closeup-202606080001.jpeg"/>
</div>
</div>
</div>
</section>`;

  let next = html
    .replace(
      /<button class="([^"]*)">All Projects<\/button>/,
      `<button type="button" data-project-filter="all" aria-pressed="true" class="$1 cursor-pointer">All Channels</button>`
    )
    .replace(
      /<button class="([^"]*)">Hospitality<\/button>/,
      `<button type="button" data-project-filter="hospitality" aria-pressed="false" class="$1 cursor-pointer">Hospitality</button>`
    )
    .replace(
      /<button class="([^"]*)">Commercial<\/button>/,
      `<button type="button" data-project-filter="commercial" aria-pressed="false" class="$1 cursor-pointer">Commercial &amp; Wholesale</button>`
    )
    .replace(
      /<button class="([^"]*)">Residential<\/button>/,
      `<button type="button" data-project-filter="residential" aria-pressed="false" class="$1 cursor-pointer">Residential &amp; SKD</button>`
    )
    .replace(/<!-- Featured Project Gallery -->[\s\S]*?<\/section>\s*<!-- Project Inquiry \/ CTA -->/, `${authenticProjectsGallery}\n<!-- Project Inquiry / CTA -->`)
    // Point dark banner Request Specs directly to Official 7-Page PDF Catalog
    .replace(
      /<a class="([^"]*)" href="\/contact(?:\.html)?">\s*Request Specs\s*<\/a>/,
      `<a class="$1" href="/downloads/RayFancy-US-118-Series-Catalog.pdf" target="_blank" rel="noopener">Download 118 PDF Catalog</a>`
    )
    .replace(/<!-- Technical Specification Snippet \(Tactile Influence\) -->[\s\S]*?<\/section>/, authenticProjectsSpecs);

  const filterJs = `<script>
(function () {
  const buttons = document.querySelectorAll('[data-project-filter]');
  const cards = document.querySelectorAll('[data-project-sector]');
  if (!buttons.length || !cards.length) return;
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-project-filter');
      buttons.forEach(function (b) {
        const active = b === btn;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.className = active
          ? 'px-8 py-3 bg-obsidian-black text-white font-label-caps text-label-caps tracking-widest uppercase transition-all cursor-pointer'
          : 'px-8 py-3 border border-outline/30 text-primary font-label-caps text-label-caps tracking-widest uppercase hover:bg-surface-container transition-all cursor-pointer';
      });
      cards.forEach(function (card) {
        const sector = card.getAttribute('data-project-sector');
        const show = target === 'all' || sector === target;
        card.style.display = show ? '' : 'none';
      });
    });
  });
})();
</script>`;

  return next.replace("</body>", `${filterJs}\n</body>`);
}

// 5. P0: Overhaul Resources page (remove BIM/Revit/V-Ray template leftovers + clickable dual catalog links + complete 5-color 118 swatches + live search & filter)
export function upgradeResourcesPage(html) {
  let next = html
    // Hero CTA points down to resource library instead of reloading /resources
    .replace(
      /href="\/resources(?:\.html)?">Explore Assets<\/a>/,
      'href="#resource-library">Explore Resources</a>'
    )
    // Fix fake Stitch series search placeholder ("AURA 250", "LUNA SOCKET")
    .replace(
      /placeholder="SEARCH RESOURCES BY PRODUCT SERIES \(E\.G\., 'AURA 250', 'LUNA SOCKET'\)\.\.\."/,
      'id="resource-search-input" aria-label="Search technical resources" placeholder="SEARCH BY ITEM OR DOCUMENT (E.G., \'A8\', \'A6\', \'SKD\', \'CATALOG\', \'WIRING\', \'QC\')..."'
    )
    // Replace Revit / AutoCAD filter buttons with real B2B electrical hardware tabs
    .replace(
      /<button class="([^"]*rayfancy-resources-filter-active)">All Files<\/button>\s*<button class="([^"]*rayfancy-resources-filter-link)">Revit<\/button>\s*<button class="([^"]*rayfancy-resources-filter-link)">AutoCAD<\/button>\s*<button class="([^"]*rayfancy-resources-filter-link)">Specifications<\/button>/,
      `<button type="button" data-res-filter="all" class="$1 cursor-pointer">All Resources</button>
<button type="button" data-res-filter="photos" class="$2 cursor-pointer">Catalog &amp; Photos</button>
<button type="button" data-res-filter="wiring" class="$2 cursor-pointer">Dimensions &amp; Wiring</button>
<button type="button" data-res-filter="specs" class="$2 cursor-pointer">Model Specs &amp; QC</button>`
    )
    // Tag Resource Grid section & 4 cards + upgrade attachment items in Card 1 into real clickable links
    .replace(
      /<!-- Resource Grid -->\s*<section class="py-section-gap bg-background">/,
      `<!-- Resource Grid -->\n<section id="resource-library" class="py-section-gap bg-background">`
    )
    .replace(
      /<!-- BIM & CAD Library -->\s*<div class="group bg-white p-10/,
      `<!-- Product Catalog & Image Library -->\n<div data-res-card="photos" data-res-keywords="catalog photos images pack a2 a5 a6 a8 skd switch socket plug overview pdf" class="group bg-white p-10`
    )
    .replace(
      /<ul class="space-y-4 mb-8">\s*<li[^>]*>\s*<span class="material-symbols-outlined text-sm">download<\/span>\s*Product Image Pack\s*<\/li>\s*<li[^>]*>\s*<span class="material-symbols-outlined text-sm">download<\/span>\s*Dimension Reference\s*<\/li>\s*<\/ul>/,
      `<ul class="space-y-4 mb-8">
<li><a href="/downloads/RayFancy-US-118-Series-Catalog.pdf" target="_blank" rel="noopener" class="flex items-center gap-3 text-label-caps font-label-caps text-primary hover:text-heritage-gold transition-colors"><span class="material-symbols-outlined text-sm">download</span> 7-Page 118 Catalog (PDF)</a></li>
<li><a href="/downloads/RayFancy-B2B-Product-Catalog-Overview.html" target="_blank" rel="noopener" class="flex items-center gap-3 text-label-caps font-label-caps text-outline hover:text-heritage-gold transition-colors"><span class="material-symbols-outlined text-sm">download</span> Printable EN/ES Model Sheet</a></li>
</ul>`
    )
    .replace(
      /<a class="([^"]*)" href="mailto:rayfancycn@gmail\.com">Browse Assets<\/a>/,
      `<a class="$1" href="/downloads/RayFancy-US-118-Series-Catalog.pdf" target="_blank" rel="noopener">Download Official PDF</a>`
    )
    .replace(
      /<!-- Technical Data Sheets -->\s*<div class="group bg-white p-10/,
      `<!-- Technical Data Sheets -->\n<div data-res-card="specs" data-res-keywords="technical data sheets pdf specifications electrical mechanical parameters a6 a8 a5 a2 socket switch" class="group bg-white p-10`
    )
    .replace(
      /<a class="([^"]*)" href="mailto:rayfancycn@gmail\.com">View Documents<\/a>/,
      `<a class="$1" href="${inquiryUrl("Technical Data Sheets (.PDF)", "Product Documentation Request")}">Request Model Specs</a>`
    )
    .replace(
      /<!-- Product References -->\s*<div class="group bg-white p-10/,
      `<!-- Product References -->\n<div data-res-card="wiring" data-res-keywords="wiring schematics diagrams mounting templates dimensions cutout installation backbox 118" class="group bg-white p-10`
    )
    .replace(
      /<a class="([^"]*)" href="mailto:rayfancycn@gmail\.com">Access Guides<\/a>/,
      `<a class="$1" href="${inquiryUrl("Wiring Schematics & Mounting Dimensions", "Product Documentation Request")}">Request Wiring Guide</a>`
    )
    .replace(
      /<!-- Documentation Vault -->\s*<div class="group bg-white p-10/,
      `<!-- Documentation Vault -->\n<div data-res-card="specs" data-res-keywords="documentation vault qc quality inspection test report market compliance oem packaging" class="group bg-white p-10`
    )
    .replace(
      /<a class="([^"]*)" href="mailto:rayfancycn@gmail\.com">Request Documentation<\/a>/,
      `<a class="$1" href="${inquiryUrl("Model QC & Market Documentation", "Product Documentation Request")}">Request QC Documents</a>`
    )
    // Replace fake Partner Portal / 3D Revit / Member Sign-in banner with authentic OEM & Distributor Support
    .replace(
      /<span class="text-heritage-gold font-label-caps text-label-caps tracking-widest uppercase mb-4 block">Partner Portal<\/span>\s*<h2 class="font-headline-lg text-headline-lg mb-6">Exclusive Trade Access<\/h2>\s*<p class="text-on-primary-container font-body-lg text-body-lg">Registered Partners get early access to 3D Revit families and bespoke configuration tools\. Simplify your design process with our premium partner suite\.<\/p>/,
      `<span class="text-heritage-gold font-label-caps text-label-caps tracking-widest uppercase mb-4 block">Distributor &amp; OEM Support</span>
<h2 class="font-headline-lg text-headline-lg mb-6">OEM Packaging &amp; Trade Catalog Support</h2>
<p class="text-on-primary-container font-body-lg text-body-lg">Preparing a regional distributor catalog or private-label OEM order? Share your target models and destination market to request high-resolution product images, inner-box dielines, and model specification notes.</p>`
    )
    .replace(
      />Become a Partner<\/a>/,
      `>Request OEM Resource Pack</a>`
    )
    .replace(
      /href="\/contact(?:\.html)?#trade-inquiry">Member Sign-in<\/a>/,
      `href="/products#verified-models">Browse 118 Series Models</a>`
    )
    // Replace fake V-Ray / Enscape / Twinmotion texture pack copy + complete all 5 official 118 finish codes (W / G / S / B / D)
    .replace(
      /Download our material texture pack for high-fidelity rendering\. Our finishes are meticulously sampled to ensure accurate representation in V-Ray, Enscape, and Twinmotion\./,
      `Evaluate true panel color, matte silk-touch or brushed metal surface texture, PC housing rigidity, and copper-alloy terminal construction across all five 118 finish codes (W / G / S / B / D) with physical samples before bulk production.`
    )
    .replace(
      /<div class="flex flex-wrap gap-4 rayfancy-resources-swatch-grid">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/,
      `<div class="flex flex-wrap gap-4 rayfancy-resources-swatch-grid">
<div class="flex items-center gap-3 rayfancy-resources-swatch">
<div class="w-8 h-8 rounded-full bg-white border border-outline-variant"></div>
<span class="font-label-caps text-label-caps text-primary">W · Clean White</span>
</div>
<div class="flex items-center gap-3 rayfancy-resources-swatch">
<div class="w-8 h-8 rounded-full bg-[#8e9299] border border-outline-variant"></div>
<span class="font-label-caps text-label-caps text-primary">G · Architectural Gray</span>
</div>
<div class="flex items-center gap-3 rayfancy-resources-swatch">
<div class="w-8 h-8 rounded-full bg-[#E5E4E2] border border-outline-variant"></div>
<span class="font-label-caps text-label-caps text-primary">S · Brushed Silver (A6)</span>
</div>
<div class="flex items-center gap-3 rayfancy-resources-swatch">
<div class="w-8 h-8 rounded-full bg-[#1c1d18] border border-outline-variant"></div>
<span class="font-label-caps text-label-caps text-primary">B · Matte Black</span>
</div>
<div class="flex items-center gap-3 rayfancy-resources-swatch">
<div class="w-8 h-8 rounded-full bg-[#D4AF37] border border-outline-variant"></div>
<span class="font-label-caps text-label-caps text-primary">D · Champagne Gold</span>
</div>
</div>
</div>
</section>`
    );

  const resourceFilterScript = `<script>
(function () {
  const input = document.querySelector('#resource-search-input');
  const buttons = document.querySelectorAll('[data-res-filter]');
  const cards = document.querySelectorAll('[data-res-card]');
  if (!cards.length) return;
  let activeCat = 'all';

  function updateCards() {
    const q = (input ? input.value : '').trim().toLowerCase();
    let visible = 0;
    cards.forEach(function (card) {
      const cat = card.getAttribute('data-res-card');
      const text = (card.textContent + ' ' + (card.getAttribute('data-res-keywords') || '')).toLowerCase();
      const catMatch = activeCat === 'all' || cat === activeCat;
      const qMatch = !q || text.includes(q);
      const show = catMatch && qMatch;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    let emptyMsg = document.querySelector('#resource-empty-state');
    if (visible === 0) {
      if (!emptyMsg) {
        emptyMsg = document.createElement('p');
        emptyMsg.id = 'resource-empty-state';
        emptyMsg.className = 'mt-8 p-6 bg-off-white border border-slate-gray/20 text-sm text-slate-gray';
        emptyMsg.innerHTML = 'No preset resource card matched that keyword. <a class="underline text-obsidian-black font-semibold" href="/contact#trade-inquiry">Send us your exact model or file request here →</a>';
        cards[0].parentElement.after(emptyMsg);
      }
      emptyMsg.style.display = '';
    } else if (emptyMsg) {
      emptyMsg.style.display = 'none';
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCat = btn.getAttribute('data-res-filter') || 'all';
      buttons.forEach(function (b) {
        const isAct = b === btn;
        b.classList.toggle('rayfancy-resources-filter-active', isAct);
        b.classList.toggle('bg-primary', isAct);
        b.classList.toggle('text-white', isAct);
        b.classList.toggle('rayfancy-resources-filter-link', !isAct);
      });
      updateCards();
    });
  });

  if (input) {
    input.addEventListener('input', updateCards);
  }
})();
</script>`;

  return next.replace("</body>", `${resourceFilterScript}\n</body>`);
}

// 6. Redesigned US Standard 118 Modular System Catalog Page (4 Series Chapters + 118 SKD + Separate Accessories)
export function upgradeProductsPage(html, productsData) {
  const COLOR_HEX = {
    W: { bg: "#ffffff", border: "rgba(83,98,113,0.45)", label: "White" },
    G: { bg: "#8e9299", border: "rgba(83,98,113,0.25)", label: "Gray" },
    S: { bg: "#d9dce0", border: "rgba(83,98,113,0.35)", label: "Silver" },
    B: { bg: "#1c1d18", border: "#1c1d18", label: "Black" },
    D: { bg: "#d4af37", border: "#b8975b", label: "Gold" },
  };

  const SERIES_CHAPTERS = [
    {
      key: "a8",
      num: "01",
      title: "A8 Series: Frameless PC Skin Panel",
      titleEs: "Serie A8 · Panel PC Skin Sin Marco (15A / 125V)",
      desc: "Edge-to-edge matte silk-touch rockers with vertical LED indicator for modern residences and hospitality projects.",
      colors: ["W", "G", "B", "D"],
      lineupImg: "/assets/optimized/catalog/a8-color-finishes-lineup.png",
      lineupAlt: "RayFancy A8 Series available finishes: White, Gray, Black, and Gold",
    },
    {
      key: "a6",
      num: "02",
      title: "118 A6 Series: Classic Curved PC Panel",
      titleEs: "Serie 118 A6 · Panel Clásico de Policarbonato (15A / 125V)",
      desc: "High-turnover curved polycarbonate frame with top luminous indicator bar for hardware wholesale and housing.",
      colors: ["W", "S", "B", "D"],
      lineupImg: "/assets/optimized/catalog/a6-color-finishes-lineup.png",
      lineupAlt: "RayFancy 118 A6 Series available finishes: White, Silver, Black, and Gold",
    },
    {
      key: "a5",
      num: "03",
      title: "A5 Series: Slim Flat PC with USB-A + Type-C",
      titleEs: "Serie A5 · Panel Plano Minimalista con USB-A + Tipo C",
      desc: "Minimalist straight flat surround featuring combined USB-A and USB Type-C fast wall-charging outlets.",
      colors: ["W", "G"],
      lineupImg: "/assets/optimized/catalog/a5-color-finishes-lineup.png",
      lineupAlt: "RayFancy A5 Series available finishes: White and Gray",
    },
    {
      key: "a2",
      num: "04",
      title: "A2 Series: Wire Drawing Brushed Metal",
      titleEs: "Serie A2 · Panel Metálico Cepillado (Gris Metálico A2-G)",
      desc: "Wear-resistant brushed metallic gray faceplate over insulated PC housing for hotels, offices, and commercial suites.",
      colors: ["G"],
      fixedFinishNote: "Fixed Finish: Brushed Metallic Gray (A2-G)",
      lineupImg: "/assets/optimized/catalog/a2-series-brushed-metal-hero.jpg",
      lineupAlt: "RayFancy A2 Series wire-drawing brushed metallic gray switch and socket",
    },
  ];

  function renderSkuCard(item, isAccessory = false) {
    const cols = item.colors || ["W"];
    const prefillLabel = `${item.series} ${item.name} (${item.model})`;
    const dotsHtml = cols
      .map((c) => {
        const meta = COLOR_HEX[c] || COLOR_HEX.W;
        return `<span title="${c}: ${meta.label}" style="width:10px;height:10px;border-radius:9999px;background:${meta.bg};border:1px solid ${meta.border};display:inline-block;"></span>`;
      })
      .join("");

    const searchHaystack = `${item.model} ${item.name} ${item.nameEs || ""} ${item.category} ${item.series}`.toLowerCase();
    const imgWrapperClass = isAccessory
      ? "aspect-[4/3] bg-white overflow-hidden mb-5 border border-slate-gray/10"
      : "h-40 bg-white flex items-center justify-center mb-5 px-4";
    const imgClass = isAccessory
      ? "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      : "max-h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-105";

    return `<article data-sku-card data-series-key="${esc(item.seriesKey)}" data-sku-group="${esc(item.functionKey)}" data-search="${esc(searchHaystack)}" data-raw-model="${esc(item.model)}" class="bg-white border border-slate-gray/15 p-6 flex flex-col justify-between group hover:border-heritage-gold transition-colors">
<div>
<div class="${imgWrapperClass}">
<img loading="lazy" decoding="async" src="${esc(item.image)}" alt="RayFancy ${esc(item.series)} ${esc(item.name)} (${esc(item.model)})" class="${imgClass}">
</div>
<div class="flex items-baseline justify-between gap-2 mb-2">
<span data-model-badge class="text-xs font-bold tracking-wider text-obsidian-black bg-off-white px-2.5 py-1 border border-slate-gray/15">${esc(item.model)}</span>
<span class="text-[11px] font-semibold uppercase tracking-wider text-slate-gray">${esc(item.category)}</span>
</div>
<h3 class="font-headline-md text-base font-semibold text-obsidian-black mb-1">${esc(item.name)}</h3>
${item.nameEs ? `<p class="text-xs text-heritage-gold font-semibold mb-2">${esc(item.nameEs)}</p>` : ""}
<p class="text-xs text-slate-gray leading-relaxed">${esc(item.summary)}</p>
</div>
<div class="mt-5 pt-3.5 border-t border-slate-gray/15 flex items-center justify-between gap-3">
<div class="flex items-center gap-1.5" aria-label="Available finishes">${isAccessory ? `<span class="text-[11px] text-slate-gray">Wholesale Add-On</span>` : dotsHtml}</div>
<a href="${inquiryUrl(prefillLabel, "Bulk Order Inquiry")}" data-sku-inquire-link data-series-label="${esc(item.series)}" data-base-name="${esc(item.name)}" data-raw-model="${esc(item.model)}" class="font-label-caps text-xs tracking-widest uppercase text-obsidian-black hover:text-heritage-gold transition-colors">Inquire →</a>
</div>
</article>`;
  }

  const chaptersHtml = SERIES_CHAPTERS.map((ch) => {
    const items = productsData.filter((p) => p.seriesKey === ch.key);
    const cardsHtml = items.map((item) => renderSkuCard(item, false)).join("\n");

    const colorControlHtml = ch.fixedFinishNote
      ? `<div class="inline-flex items-center gap-2 px-3 py-1.5 bg-off-white border border-slate-gray/20 text-xs font-semibold text-obsidian-black">
<span style="width:11px;height:11px;border-radius:9999px;background:#8e9299;display:inline-block;"></span>
<span>${esc(ch.fixedFinishNote)}</span>
</div>`
      : `<div class="flex flex-wrap items-center gap-2" data-series-color-bar="${ch.key}">
<span class="text-xs font-semibold text-slate-gray mr-1">Preview Finish [X]:</span>
<button type="button" data-series-color-target="${ch.key}" data-color-code="" data-color-label="" class="px-2.5 py-1 border border-obsidian-black bg-obsidian-black text-white text-xs font-semibold cursor-pointer">[X] All</button>
${ch.colors
  .map((c) => {
    const meta = COLOR_HEX[c] || COLOR_HEX.W;
    return `<button type="button" data-series-color-target="${ch.key}" data-color-code="${c}" data-color-label="${meta.label}" class="inline-flex items-center gap-1.5 px-2.5 py-1 border border-slate-gray/25 bg-white text-xs font-semibold text-obsidian-black cursor-pointer hover:border-heritage-gold">
<span style="width:10px;height:10px;border-radius:9999px;background:${meta.bg};border:1px solid ${meta.border};display:inline-block;"></span>
<span>${c} · ${meta.label}</span>
</button>`;
  })
  .join("\n")}
</div>`;

    const lineupVisualHtml =
      ch.key === "a2"
        ? `<div class="bg-white border border-slate-gray/15 p-4 flex items-center gap-4">
<div class="w-24 h-20 overflow-hidden shrink-0 bg-off-white">
<img loading="lazy" decoding="async" src="${esc(ch.lineupImg)}" alt="${esc(ch.lineupAlt)}" class="w-full h-full object-cover">
</div>
<div>
<p class="text-xs font-bold uppercase tracking-wider text-obsidian-black mb-1">Brushed Metallic Gray (A2-G)</p>
<p class="text-xs text-slate-gray leading-relaxed mb-2">All ${items.length} A2 configurations share a unified wire-drawing metal front plate.</p>
<a href="${inquiryUrl(`Full ${ch.title} (${items.length} Models)`, "Bulk Order Inquiry")}" class="font-label-caps text-[11px] tracking-widest uppercase text-obsidian-black underline hover:text-heritage-gold">Quote Full A2 Series →</a>
</div>
</div>`
        : `<div class="bg-white border border-slate-gray/15 p-4">
<img loading="lazy" decoding="async" src="${esc(ch.lineupImg)}" alt="${esc(ch.lineupAlt)}" class="w-full h-auto object-contain max-h-24 mx-auto">
</div>`;

    return `<section id="series-${ch.key}" data-series-chapter="${ch.key}" class="py-14 border-t border-slate-gray/15">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
<div class="lg:col-span-7">
<div class="flex flex-wrap items-center gap-3 mb-2">
<span class="text-xs font-bold uppercase tracking-widest text-heritage-gold">SERIES ${ch.num} · ${items.length} MODELS</span>
<span class="text-xs text-slate-gray">${esc(ch.titleEs)}</span>
</div>
<h2 class="font-headline-lg text-2xl md:text-3xl font-semibold text-obsidian-black mb-3">${esc(ch.title)}</h2>
<p style="margin:12px 0 20px;text-decoration:underline"><a href="/${ch.key}-switches-sockets">Compare ${ch.key.toUpperCase()} models</a> · <a lang="es" href="/es-${ch.key}-interruptores-tomacorrientes">Ver modelos en español</a></p>
<p class="text-sm text-slate-gray max-w-2xl mb-5">${esc(ch.desc)}</p>
${colorControlHtml}
</div>
<div class="lg:col-span-5">
${lineupVisualHtml}
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-chapter-grid="${ch.key}">
${cardsHtml}
</div>
</section>`;
  }).join("\n");

  const accessoriesItems = productsData.filter((p) => p.seriesKey === "accessories");
  const accessoriesCardsHtml = accessoriesItems.map((item) => renderSkuCard(item, true)).join("\n");

  const skdModuleRowsHtml = [
    ["118-01 ~ 05 / -06", "1 to 3 Gang Switches (1-Way / 2-Way -1) & Door Bell (-06)", "Interruptores 1 a 3 Módulos y Timbre"],
    ["118-07 / 08 / 09 / 10", "2-Pin (-07), 3-Pole US 15A (-08), Thailand 3-Pole (-09), MF Universal (-10)", "Tomas 2 Pines, 3 Polos US, Regional y Universal MF"],
    ["118-11 / 12", "Dual USB Charger (-11) & Combined USB-A + Type-C Module (-12)", "Cargador Doble USB (-11) y USB-A + Tipo C (-12)"],
    ["118-13 ~ 17 / 30", "TV (-13), SAT (-14), TEL (-15), RJ45 (-16), Dimmer (-17), Blank (-30)", "TV, Satélite, Teléfono, Datos RJ45, Dimmer y Ciego"],
    ["118-32 ~ 37", "Double 3-Pole Outlets (-32/-33) & Double 3-Pole with USB / Type-C (-34~-37)", "Doble Toma 3 Polos Sencilla y con Carga USB / Tipo C"],
  ]
    .map(
      ([baseCode, enText, esText]) => `<div class="py-3.5 border-b border-slate-gray/15 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
<span data-skd-code data-base-skd="${esc(baseCode)}" class="text-xs font-bold tracking-wider text-obsidian-black shrink-0">[W/G/B/D]${esc(baseCode)}</span>
<div class="md:text-right">
<p class="text-xs font-semibold text-obsidian-black">${esc(enText)}</p>
<p class="text-[11px] text-slate-gray">${esc(esText)}</p>
</div>
</div>`
    )
    .join("\n");

  const rebuiltMain = `<main>
<!-- Section 1: Full-Bleed Architectural Hero (Aligned with Home & Resources Page Style) -->
<section class="relative h-[600px] md:h-[660px] flex items-center overflow-hidden bg-surface">
<div class="absolute inset-0 z-0">
<img fetchpriority="high" loading="eager" decoding="async" src="/assets/optimized/products/silver-switch-hero.jpg" alt="RayFancy frameless architectural wall switch mounted on sunlit plaster wall" class="rayfancy-hero-bg w-full h-full object-cover">
<div class="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/10"></div>
</div>
<div class="relative z-10 max-w-container-max mx-auto px-margin-desktop w-full">
<div class="max-w-2xl rayfancy-hero-copy">
<span class="font-label-caps text-label-caps text-heritage-gold tracking-[0.2em] mb-5 block uppercase">PRODUCT COLLECTIONS</span>
<h1 class="font-display-lg text-display-lg text-obsidian-black mb-6 leading-tight">118 Series<br/>Switches and Sockets</h1>
<p class="font-body-lg text-body-lg text-slate-gray max-w-xl mb-10">Factory-direct US Standard 118 wall switches, 15A/125V sockets, USB-A + Type-C outlets, and SKD modular components engineered for global distributors, project contractors, and OEM programs.</p>
<div class="flex flex-col sm:flex-row gap-4">
<a href="/downloads/RayFancy-US-118-Series-Catalog.pdf" target="_blank" rel="noopener" class="bg-obsidian-black text-white px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-heritage-gold transition-all duration-300 text-center">Download PDF Catalog</a>
<a href="/contact#trade-inquiry" class="border border-slate-gray text-primary bg-white/70 px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-white transition-all duration-300 text-center">Request Sample &amp; Quote</a>
</div>
</div>
</div>
</section>

<!-- Section 2: Slim Sticky Bar with Collapsible Product Selection Drawer (Hidden by Default) -->
<nav aria-label="Outlet buying guides" style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px 30px;padding:20px 5%;text-decoration:underline;text-underline-offset:4px">
<a href="/duplex-outlets-15a-125v">15 A / 125 V duplex outlets without USB</a>
<a lang="es" href="/es-tomacorriente-doble-15a-125v">Tomacorrientes dobles de 15 A y 125 V sin USB</a>
<a href="/double-wall-outlets-usb-a-usb-c">Compare double outlets with USB-A and USB-C</a>
<a lang="es" href="/es-tomacorriente-doble-usb-a-tipo-c">Comparar tomacorrientes dobles con USB-A y tipo C</a>
</nav>
<div id="verified-models" class="sticky top-16 z-30 bg-surface/95 backdrop-blur-sm border-b border-slate-gray/15">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-3.5">
<div class="flex flex-wrap items-center justify-between gap-4">
<div class="flex flex-wrap items-center gap-3">
<span class="font-label-caps text-xs tracking-[0.18em] uppercase text-heritage-gold">COLLECTION VIEW</span>
<span class="text-slate-gray/40">|</span>
<span id="rayfancy-filter-summary" class="text-xs md:text-sm font-semibold text-obsidian-black">All Catalog · 48 Models</span>
<button type="button" id="rayfancy-reset-filters" class="hidden text-xs font-semibold underline text-heritage-gold hover:text-obsidian-black cursor-pointer">Reset</button>
</div>
<button type="button" id="rayfancy-toggle-filter-drawer" aria-expanded="false" aria-controls="rayfancy-filter-drawer" class="inline-flex items-center gap-2.5 px-4 py-2 border border-obsidian-black/25 bg-white hover:border-obsidian-black text-obsidian-black font-label-caps text-xs tracking-wider uppercase cursor-pointer transition-colors">
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>
<span id="rayfancy-toggle-filter-label">Model Filter &amp; Search</span>
<span id="rayfancy-toggle-filter-chevron" class="text-[11px] leading-none transition-transform duration-200">▾</span>
</button>
</div>

<!-- Collapsible Product Selection Details Panel -->
<div id="rayfancy-filter-drawer" class="hidden mt-3.5 mb-1 bg-white border border-slate-gray/20 p-5 md:p-6 tactile-shadow space-y-5">
<div>
<p class="font-label-caps text-[11px] tracking-widest uppercase text-slate-gray mb-2.5">1. Select Series or Section</p>
<div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter catalog by series chapter">
<button type="button" data-filter-chapter="all" data-chapter-label="All Catalog" class="px-3.5 py-2 bg-obsidian-black text-white font-label-caps text-xs tracking-wider uppercase cursor-pointer">All Catalog (48)</button>
<button type="button" data-filter-chapter="a8" data-chapter-label="01 · A8 Frameless" class="px-3.5 py-2 bg-white border border-slate-gray/20 text-obsidian-black hover:border-heritage-gold font-label-caps text-xs tracking-wider uppercase cursor-pointer">01 · A8 Frameless (15)</button>
<button type="button" data-filter-chapter="a6" data-chapter-label="02 · 118 A6 Classic" class="px-3.5 py-2 bg-white border border-slate-gray/20 text-obsidian-black hover:border-heritage-gold font-label-caps text-xs tracking-wider uppercase cursor-pointer">02 · 118 A6 Classic (12)</button>
<button type="button" data-filter-chapter="a5" data-chapter-label="03 · A5 Slim Flat" class="px-3.5 py-2 bg-white border border-slate-gray/20 text-obsidian-black hover:border-heritage-gold font-label-caps text-xs tracking-wider uppercase cursor-pointer">03 · A5 Slim Flat (9)</button>
<button type="button" data-filter-chapter="a2" data-chapter-label="04 · A2 Metal" class="px-3.5 py-2 bg-white border border-slate-gray/20 text-obsidian-black hover:border-heritage-gold font-label-caps text-xs tracking-wider uppercase cursor-pointer">04 · A2 Metal (9)</button>
<button type="button" data-filter-chapter="skd" data-chapter-label="05 · 118 SKD System" class="px-3.5 py-2 bg-white border border-slate-gray/20 text-obsidian-black hover:border-heritage-gold font-label-caps text-xs tracking-wider uppercase cursor-pointer">05 · 118 SKD System</button>
<button type="button" data-filter-chapter="accessories" data-chapter-label="Other Accessories" class="px-3.5 py-2 bg-white border border-slate-gray/20 text-slate-gray hover:text-obsidian-black font-label-caps text-xs tracking-wider uppercase cursor-pointer">Other Accessories (3)</button>
</div>
</div>

<div class="pt-4 border-t border-slate-gray/15 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
<div>
<p class="font-label-caps text-[11px] tracking-widest uppercase text-slate-gray mb-2.5">2. Filter by Function</p>
<div class="flex flex-wrap items-center gap-1.5" aria-label="Filter 118 models by function">
<button type="button" data-filter-fn="" data-fn-label="" class="px-3 py-1.5 bg-obsidian-black text-white text-xs font-semibold cursor-pointer">All Functions</button>
<button type="button" data-filter-fn="switches" data-fn-label="Switches &amp; Bell" class="px-3 py-1.5 bg-white border border-slate-gray/20 text-slate-gray hover:text-obsidian-black text-xs font-semibold cursor-pointer">Switches &amp; Bell</button>
<button type="button" data-filter-fn="sockets" data-fn-label="3-Pole &amp; MF Sockets" class="px-3 py-1.5 bg-white border border-slate-gray/20 text-slate-gray hover:text-obsidian-black text-xs font-semibold cursor-pointer">3-Pole &amp; MF Sockets</button>
<button type="button" data-filter-fn="combos" data-fn-label="Switch + Socket" class="px-3 py-1.5 bg-white border border-slate-gray/20 text-slate-gray hover:text-obsidian-black text-xs font-semibold cursor-pointer">Switch + Socket</button>
<button type="button" data-filter-fn="usb" data-fn-label="USB &amp; Type-C" class="px-3 py-1.5 bg-white border border-slate-gray/20 text-slate-gray hover:text-obsidian-black text-xs font-semibold cursor-pointer">USB &amp; Type-C</button>
<button type="button" data-filter-fn="data" data-fn-label="RJ45 / TV / Dimmer" class="px-3 py-1.5 bg-white border border-slate-gray/20 text-slate-gray hover:text-obsidian-black text-xs font-semibold cursor-pointer">RJ45 / TV / Dimmer</button>
</div>
</div>
<div class="w-full lg:w-80">
<label for="rayfancy-sku-search" class="font-label-caps text-[11px] tracking-widest uppercase text-slate-gray mb-2 block">3. Quick Model Search</label>
<input id="rayfancy-sku-search" type="search" placeholder="Search code (e.g. A8, -18, Type-C, RJ45)..." class="w-full bg-off-white border border-slate-gray/25 px-3.5 py-2 text-xs text-obsidian-black outline-none focus:border-heritage-gold focus:bg-white">
</div>
</div>

<div class="pt-3.5 border-t border-slate-gray/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-gray">
<p><strong>Model Code Rule:</strong> Replace <strong>[X]</strong> with finish code (<strong>W</strong> White · <strong>G</strong> Gray · <strong>S</strong> Silver · <strong>B</strong> Black · <strong>D</strong> Gold). Switch suffix <strong>-1</strong> denotes <strong>2-Way (Conmutable)</strong>.</p>
<button type="button" id="rayfancy-close-filter-drawer" class="self-end sm:self-auto shrink-0 font-label-caps text-[11px] tracking-widest uppercase text-obsidian-black hover:text-heritage-gold underline cursor-pointer">Hide Panel ↑</button>
</div>
</div>
</div>
</div>

<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-6">
<p id="rayfancy-empty-catalog" class="hidden my-10 p-6 bg-off-white border border-slate-gray/20 text-sm text-slate-gray">No models matched your current filter combination. <button type="button" id="rayfancy-empty-reset" class="underline font-semibold text-obsidian-black cursor-pointer">Show all catalog items</button></p>

<!-- Chapters 01 to 04: The 4 Core US Standard 118 Series (45 Verified Models with 1:1 Studio Cutouts) -->
${chaptersHtml}

<!-- Chapter 05: 118 Modular System (SKD Face Frames & Snap-In Function Parts) -->
<section id="modular-118-system" data-series-chapter="skd" aria-labelledby="rayfancy-modular-heading" class="py-16 border-t border-slate-gray/15">
<div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
<div>
<span class="text-xs font-bold uppercase tracking-widest text-heritage-gold block mb-2">SERIES 05 · SISTEMA MODULAR 118 (SKD)</span>
<h2 id="rayfancy-modular-heading" class="font-headline-lg text-2xl md:text-3xl font-semibold text-obsidian-black mb-2">118 Modular Face Frames &amp; Function Inserts</h2>
<p class="text-sm text-slate-gray max-w-2xl">Order face frames and snap-in functional modules separately for local SKD assembly, custom multi-gang combinations, and leaner distributor warehouse inventory.</p>
</div>
<a href="${inquiryUrl("118 Modular System: SKD Face Frames & Function Inserts ([W/G/B/D]118-01~37)", "Bulk Order Inquiry")}" id="rayfancy-skd-inquire-btn" class="inline-block bg-primary text-white px-7 py-3.5 font-label-caps text-xs tracking-widest uppercase hover:bg-heritage-gold transition-colors shrink-0">Quote SKD Frames &amp; Modules →</a>
</div>

<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
<div class="bg-white border border-slate-gray/15 p-6">
<div class="flex items-baseline justify-between gap-2 mb-3">
<h3 class="font-headline-md text-base font-semibold text-obsidian-black">118 A6 PC Material Frames</h3>
<span class="text-xs font-semibold text-heritage-gold">White · Silver · Black · Gold</span>
</div>
<p class="text-xs text-slate-gray mb-4">Window formats: <strong>Big Board</strong>, <strong>One midboard</strong>, <strong>Two small boards</strong>, and <strong>Small Board</strong>.</p>
<div class="bg-white p-2 border border-slate-gray/10">
<img loading="lazy" decoding="async" src="/assets/optimized/catalog/skd-118-a6-pc-frames.png" alt="RayFancy 118 A6 PC Material Face Frames: Big Board, One midboard, Two small boards, Small Board" class="w-full h-auto object-contain">
</div>
</div>

<div class="bg-white border border-slate-gray/15 p-6">
<div class="flex items-baseline justify-between gap-2 mb-3">
<h3 class="font-headline-md text-base font-semibold text-obsidian-black">118 PC Skin Frames (A8 Style)</h3>
<span class="text-xs font-semibold text-heritage-gold">White · Gray · Black · Gold</span>
</div>
<p class="text-xs text-slate-gray mb-4">Frameless matte skin plates in <strong>Big Board</strong>, <strong>One midboard</strong>, and <strong>Small Board</strong> openings.</p>
<div class="bg-white p-2 border border-slate-gray/10">
<img loading="lazy" decoding="async" src="/assets/optimized/catalog/skd-118-a8-skin-frames.png" alt="RayFancy 118 A8 Style PC Skin Face Frames: Big Board, One midboard, Small Board" class="w-full h-auto object-contain">
</div>
</div>
</div>

<div class="bg-white border border-slate-gray/15 p-6 md:p-8">
<div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
<div>
<h3 class="font-headline-md text-lg font-semibold text-obsidian-black mb-1">118 Snap-In Function Modules ([W/G/B/D]118-01 ~ 37)</h3>
<p class="text-xs text-slate-gray">Interchangeable inserts shared across 118 frames. Select a color prefix below to preview exact module ordering codes:</p>
</div>
<div class="flex flex-wrap items-center gap-1.5" id="rayfancy-skd-color-bar">
<button type="button" data-skd-prefix="[W/G/B/D]" class="px-2.5 py-1 border border-obsidian-black bg-obsidian-black text-white text-xs font-semibold cursor-pointer">[X] All</button>
<button type="button" data-skd-prefix="W" class="px-2.5 py-1 border border-slate-gray/25 bg-white text-xs font-semibold text-obsidian-black cursor-pointer">W · White</button>
<button type="button" data-skd-prefix="G" class="px-2.5 py-1 border border-slate-gray/25 bg-white text-xs font-semibold text-obsidian-black cursor-pointer">G · Gray</button>
<button type="button" data-skd-prefix="B" class="px-2.5 py-1 border border-slate-gray/25 bg-white text-xs font-semibold text-obsidian-black cursor-pointer">B · Black</button>
<button type="button" data-skd-prefix="D" class="px-2.5 py-1 border border-slate-gray/25 bg-white text-xs font-semibold text-obsidian-black cursor-pointer">D · Gold</button>
</div>
</div>

<div class="space-y-4 mb-8">
<div class="bg-white border border-slate-gray/10 p-3">
<img loading="lazy" decoding="async" src="/assets/optimized/catalog/skd-118-function-modules-01-30.png" alt="RayFancy 118 Function Modules W118-01 through W118-14 switches, sockets, USB-A+C, TV and satellite inserts" class="w-full h-auto object-contain">
</div>
<div class="bg-white border border-slate-gray/10 p-3">
<img loading="lazy" decoding="async" src="/assets/optimized/catalog/skd-118-function-modules-32-37.png" alt="RayFancy 118 Double 3-Pole and USB Type-C Socket Modules W118-32 through W118-37" class="w-full h-auto object-contain">
</div>
</div>

<div class="bg-off-white p-6 border border-slate-gray/15">
${skdModuleRowsHtml}
</div>
</div>
</section>

<!-- Separate Bottom Section: Other Non-118 Electrical Accessories -->
<section id="other-accessories" data-series-chapter="accessories" aria-labelledby="other-accessories-heading" class="mt-12 bg-off-white border border-slate-gray/20 p-8 md:p-10">
<div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
<div>
<span class="text-xs font-bold uppercase tracking-widest text-slate-gray block mb-2">SEPARATE WHOLESALE ADD-ONS · NON-118 ITEMS</span>
<h2 id="other-accessories-heading" class="font-headline-lg text-2xl font-semibold text-obsidian-black mb-2">Other Electrical Accessories</h2>
<p class="text-sm text-slate-gray max-w-2xl">Complementary NEMA wall receptacles, heavy-duty industrial plugs, and E27 lamp holders supplied separately for hardware distributors consolidating mixed containers.</p>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-chapter-grid="accessories">
${accessoriesCardsHtml}
</div>
</section>
</div>
</main>`;

  let next = html
    .replace(/<main[\s\S]*?<\/main>/, rebuiltMain)
    .replace(/<script>\s*\/\/ Smooth reveal on scroll logic[\s\S]*?<\/script>/, "");

  const productFilterScript = `<script>
(function () {
  let activeChapter = 'all';
  let activeChapterLabel = 'All Catalog';
  let activeFn = '';
  let activeFnLabel = '';
  let searchQuery = '';
  let drawerOpen = false;

  const toggleBtn = document.querySelector('#rayfancy-toggle-filter-drawer');
  const toggleLabel = document.querySelector('#rayfancy-toggle-filter-label');
  const toggleChevron = document.querySelector('#rayfancy-toggle-filter-chevron');
  const closeBtn = document.querySelector('#rayfancy-close-filter-drawer');
  const drawer = document.querySelector('#rayfancy-filter-drawer');
  const summaryEl = document.querySelector('#rayfancy-filter-summary');

  const chapterBtns = document.querySelectorAll('[data-filter-chapter]');
  const fnBtns = document.querySelectorAll('[data-filter-fn]');
  const searchInput = document.querySelector('#rayfancy-sku-search');
  const resetBtn = document.querySelector('#rayfancy-reset-filters');
  const emptyBox = document.querySelector('#rayfancy-empty-catalog');
  const emptyReset = document.querySelector('#rayfancy-empty-reset');
  const chapters = document.querySelectorAll('[data-series-chapter]');

  function setDrawerOpen(nextOpen) {
    drawerOpen = Boolean(nextOpen);
    if (drawer) drawer.classList.toggle('hidden', !drawerOpen);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', drawerOpen ? 'true' : 'false');
      toggleBtn.className = drawerOpen
        ? 'inline-flex items-center gap-2.5 px-4 py-2 border border-obsidian-black bg-obsidian-black text-white font-label-caps text-xs tracking-wider uppercase cursor-pointer transition-colors'
        : 'inline-flex items-center gap-2.5 px-4 py-2 border border-obsidian-black/25 bg-white hover:border-obsidian-black text-obsidian-black font-label-caps text-xs tracking-wider uppercase cursor-pointer transition-colors';
    }
    if (toggleLabel) {
      toggleLabel.textContent = drawerOpen ? 'Hide Selection' : 'Model Filter & Search';
    }
    if (toggleChevron) {
      toggleChevron.textContent = drawerOpen ? '▴' : '▾';
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      setDrawerOpen(!drawerOpen);
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
  });

  function updateVisibility() {
    let anyVisibleSection = false;
    let totalVisibleCards = 0;
    const isFilteringSku = Boolean(activeFn || searchQuery);

    chapters.forEach(function (sec) {
      const chKey = sec.getAttribute('data-series-chapter') || '';
      const chapterMatches = activeChapter === 'all' || activeChapter === chKey;

      if (!chapterMatches) {
        sec.style.display = 'none';
        return;
      }

      if (chKey === 'skd') {
        if (activeChapter === 'skd') {
          sec.style.display = '';
          anyVisibleSection = true;
        } else if (isFilteringSku) {
          const skdMatch = !activeFn && sec.textContent.toLowerCase().includes(searchQuery);
          sec.style.display = skdMatch ? '' : 'none';
          if (skdMatch) anyVisibleSection = true;
        } else {
          sec.style.display = '';
          anyVisibleSection = true;
        }
        return;
      }

      const cards = sec.querySelectorAll('[data-sku-card]');
      let visibleCards = 0;
      cards.forEach(function (card) {
        const fn = card.getAttribute('data-sku-group') || '';
        const hay = card.getAttribute('data-search') || '';
        const fnOk = !activeFn || fn === activeFn;
        const qOk = !searchQuery || hay.includes(searchQuery);
        const show = fnOk && qOk;
        card.style.display = show ? '' : 'none';
        if (show) visibleCards++;
      });

      totalVisibleCards += visibleCards;
      sec.style.display = visibleCards > 0 ? '' : 'none';
      if (visibleCards > 0) anyVisibleSection = true;
    });

    chapterBtns.forEach(function (btn) {
      const val = btn.getAttribute('data-filter-chapter') || 'all';
      const act = val === activeChapter;
      btn.className = act
        ? 'px-3.5 py-2 bg-obsidian-black text-white font-label-caps text-xs tracking-wider uppercase cursor-pointer'
        : 'px-3.5 py-2 bg-white border border-slate-gray/20 text-obsidian-black hover:border-heritage-gold font-label-caps text-xs tracking-wider uppercase cursor-pointer';
    });

    fnBtns.forEach(function (btn) {
      const val = btn.getAttribute('data-filter-fn') || '';
      const act = val === activeFn;
      btn.className = act
        ? 'px-3 py-1.5 bg-obsidian-black text-white text-xs font-semibold cursor-pointer'
        : 'px-3 py-1.5 bg-white border border-slate-gray/20 text-slate-gray hover:text-obsidian-black text-xs font-semibold cursor-pointer';
    });

    if (summaryEl) {
      const parts = [activeChapterLabel];
      if (activeFnLabel) parts.push(activeFnLabel);
      if (searchQuery) parts.push('"' + searchQuery + '"');
      if (activeChapter !== 'skd') {
        parts.push(totalVisibleCards + (totalVisibleCards === 1 ? ' Model' : ' Models'));
      }
      summaryEl.textContent = parts.join(' · ');
    }

    const hasFilters = activeChapter !== 'all' || Boolean(activeFn) || Boolean(searchQuery);
    if (resetBtn) resetBtn.classList.toggle('hidden', !hasFilters);
    if (emptyBox) emptyBox.classList.toggle('hidden', anyVisibleSection);
  }

  chapterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeChapter = btn.getAttribute('data-filter-chapter') || 'all';
      activeChapterLabel = btn.getAttribute('data-chapter-label') || 'All Catalog';
      if (activeChapter === 'skd' || activeChapter === 'accessories') {
        activeFn = '';
        activeFnLabel = '';
      }
      updateVisibility();
    });
  });

  fnBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const val = btn.getAttribute('data-filter-fn') || '';
      if (activeFn === val) {
        activeFn = '';
        activeFnLabel = '';
      } else {
        activeFn = val;
        activeFnLabel = btn.getAttribute('data-fn-label') || '';
      }
      if (activeFn && (activeChapter === 'skd' || activeChapter === 'accessories')) {
        activeChapter = 'all';
        activeChapterLabel = 'All Catalog';
      }
      updateVisibility();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value.trim().toLowerCase();
      updateVisibility();
    });
  }

  function resetAll() {
    activeChapter = 'all';
    activeChapterLabel = 'All Catalog';
    activeFn = '';
    activeFnLabel = '';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    updateVisibility();
  }

  if (resetBtn) resetBtn.addEventListener('click', resetAll);
  if (emptyReset) emptyReset.addEventListener('click', resetAll);

  // Per-Series Independent Finish [X] Selector (never hides other series!)
  document.querySelectorAll('[data-series-color-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetSeries = btn.getAttribute('data-series-color-target');
      const code = btn.getAttribute('data-color-code') || '';
      const label = btn.getAttribute('data-color-label') || '';

      document.querySelectorAll('[data-series-color-target="' + targetSeries + '"]').forEach(function (b) {
        const isAct = b === btn;
        b.className = isAct
          ? 'inline-flex items-center gap-1.5 px-2.5 py-1 border border-obsidian-black bg-obsidian-black text-white text-xs font-semibold cursor-pointer'
          : 'inline-flex items-center gap-1.5 px-2.5 py-1 border border-slate-gray/25 bg-white text-xs font-semibold text-obsidian-black cursor-pointer hover:border-heritage-gold';
      });

      const section = document.querySelector('[data-series-chapter="' + targetSeries + '"]');
      if (!section) return;
      section.querySelectorAll('[data-sku-card]').forEach(function (card) {
        const rawModel = card.getAttribute('data-raw-model') || '';
        const resolved = code ? rawModel.replace(/\\[X\\]/g, code) : rawModel;
        const badge = card.querySelector('[data-model-badge]');
        if (badge) badge.textContent = resolved;

        const link = card.querySelector('[data-sku-inquire-link]');
        if (link) {
          const sLabel = link.getAttribute('data-series-label') || '';
          const bName = link.getAttribute('data-base-name') || '';
          const finishSuffix = label ? ' - ' + label : '';
          const p = new URLSearchParams();
          p.set('product', sLabel + ' ' + bName + ' (' + resolved + finishSuffix + ')');
          p.set('type', 'Bulk Order Inquiry');
          link.setAttribute('href', '/contact?' + p.toString() + '#trade-inquiry');
        }
      });
    });
  });

  // 118 SKD Function Module Color Prefix Selector ([W/G/B/D]118-01 -> W118-01)
  document.querySelectorAll('[data-skd-prefix]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const prefix = btn.getAttribute('data-skd-prefix') || '[W/G/B/D]';
      document.querySelectorAll('[data-skd-prefix]').forEach(function (b) {
        const act = b === btn;
        b.className = act
          ? 'px-2.5 py-1 border border-obsidian-black bg-obsidian-black text-white text-xs font-semibold cursor-pointer'
          : 'px-2.5 py-1 border border-slate-gray/25 bg-white text-xs font-semibold text-obsidian-black cursor-pointer';
      });
      document.querySelectorAll('[data-skd-code]').forEach(function (el) {
        const base = el.getAttribute('data-base-skd') || '';
        el.textContent = prefix + base;
      });
      const skdBtn = document.querySelector('#rayfancy-skd-inquire-btn');
      if (skdBtn) {
        const p = new URLSearchParams();
        p.set('product', '118 Modular SKD Frames & Modules (' + prefix + '118-01~37)');
        p.set('type', 'Bulk Order Inquiry');
        skdBtn.setAttribute('href', '/contact?' + p.toString() + '#trade-inquiry');
      }
    });
  });
})();
</script>`;

  return next.replace("</body>", `${productFilterScript}\n</body>`);
}

// 7. P1 + P3: Global Footer Trust Details + Floating WhatsApp & Quick Inquiry Widget + Optional Analytics Hook
export function injectGlobalConversionEnhancements(html, contact) {
  // Upgrade footer links & add visible verified contact facts in footer
  let next = html
    .replace(
      /<a class="rayfancy-site-footer-link" href="\/contact(?:\.html)?">Terms of Service<\/a>/,
      `<a class="rayfancy-site-footer-link" href="/products#verified-models">118 Series Catalog</a>`
    )
    .replace(
      /<a class="rayfancy-site-footer-link" href="\/contact(?:\.html)?">Trade Account<\/a>/,
      `<a class="rayfancy-site-footer-link" href="/downloads/RayFancy-US-118-Series-Catalog.pdf" target="_blank" rel="noopener">Official PDF Catalog</a>`
    )
    .replace(
      /(<p class="rayfancy-site-footer-copy">[\s\S]*?<\/p>)/,
      `$1\n<p style="color:rgba(255,255,255,.62);font-size:13px;line-height:1.7;margin:-20px 0 28px;">Factory Base: ${esc(contact.address)}<br>Email: <a style="color:#d2b06d;text-decoration:underline;" href="mailto:${esc(contact.email)}">${esc(contact.email)}</a> · WhatsApp: <a style="color:#d2b06d;text-decoration:underline;" href="${esc(contact.whatsapp1)}" target="_blank" rel="noopener">${esc(contact.phone1)}</a></p>`
    );

  const floatCss = `<style>
  .rayfancy-float-widget{position:fixed;right:20px;bottom:20px;z-index:60;font-family:Montserrat,Arial,sans-serif;}
  .rayfancy-float-widget summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:10px;background:#1c1d18;color:#fff;border:1px solid #B5A27A;padding:12px 18px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;box-shadow:0 16px 36px rgba(0,0,0,.26);transition:background .2s;}
  .rayfancy-float-widget summary::-webkit-details-marker{display:none;}
  .rayfancy-float-widget summary:hover{background:#B5A27A;color:#1c1d18;}
  .rayfancy-float-panel{position:absolute;right:0;bottom:54px;width:288px;background:#fff;color:#1a1c1c;border:1px solid rgba(28,29,24,.16);border-top:3px solid #B5A27A;padding:18px;box-shadow:0 24px 54px rgba(0,0,0,.22);}
  .rayfancy-float-title{font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#B5A27A;margin:0 0 6px;}
  .rayfancy-float-sub{font-family:"Open Sans",Arial,sans-serif;font-size:12px;line-height:1.45;color:#536271;margin:0 0 14px;}
  .rayfancy-float-link{display:flex;align-items:center;justify-content:space-between;padding:9px 10px;margin-bottom:6px;background:#f9f9f8;color:#1c1d18;text-decoration:none;font-size:12px;font-weight:600;border:1px solid rgba(83,98,113,.14);transition:border-color .2s,background .2s;}
  .rayfancy-float-link:hover{border-color:#B5A27A;background:#f3eee3;}
  .rayfancy-float-cta{display:block;text-align:center;margin-top:10px;padding:11px 12px;background:#1c1d18;color:#fff;text-decoration:none;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;}
  .rayfancy-float-cta:hover{background:#B5A27A;}
  @media (max-width:768px){.rayfancy-float-widget{right:14px;bottom:14px;}.rayfancy-float-widget summary{padding:10px 14px;font-size:11px;}}
  @media print{.rayfancy-float-widget{display:none!important;}}
</style>`;

  const spanishPage = html.includes('<html lang="es"');
  const floatHtml = `<!-- Global B2B Quick Contact & WhatsApp Widget -->
<details class="rayfancy-float-widget">
<summary aria-label="${spanishPage?"WhatsApp y consultas comerciales":"Quick WhatsApp and Trade Inquiry"}">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B5A27A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.2a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92z"/></svg>
<span>${spanishPage?"WhatsApp / Consultas":"WhatsApp / Inquiry"}</span>
</summary>
<div class="rayfancy-float-panel">
<p class="rayfancy-float-title">${spanishPage?"Ventas en Wenzhou":"Wenzhou Export Desk"}</p>
<p class="rayfancy-float-sub">${spanishPage?"Escríbanos por WhatsApp o consulte por un modelo.":"Chat with RayFancy sales on WhatsApp or send a model inquiry."}</p>
<a class="rayfancy-float-link" href="${esc(contact.whatsapp1)}" target="_blank" rel="noopener" data-track-event="whatsapp_click_1"><span>WhatsApp ${spanishPage?"Ventas":"Sales"} 1</span><span>${esc(contact.phone1)}</span></a>
<a class="rayfancy-float-link" href="${esc(contact.whatsapp2)}" target="_blank" rel="noopener" data-track-event="whatsapp_click_2"><span>WhatsApp ${spanishPage?"Ventas":"Sales"} 2</span><span>${esc(contact.phone2)}</span></a>
<a class="rayfancy-float-link" href="${esc(contact.whatsapp3)}" target="_blank" rel="noopener" data-track-event="whatsapp_click_3"><span>WhatsApp ${spanishPage?"Ventas":"Sales"} 3</span><span>${esc(contact.phone3)}</span></a>
<a class="rayfancy-float-link" href="mailto:${esc(contact.email)}" data-track-event="email_click"><span>${spanishPage?"Correo electrónico":"Direct Email"}</span><span>${esc(contact.email)}</span></a>
<a class="rayfancy-float-cta" href="/contact${spanishPage?"?lang=es":""}#trade-inquiry" data-track-event="float_inquiry_form">${spanishPage?"FORMULARIO DE CONSULTA":"ONLINE INQUIRY FORM"} →</a>
</div>
</details>`;

  // Optional zero-cookie Cloudflare Web Analytics beacon (enabled automatically when RAYFANCY_CF_BEACON_TOKEN is set)
  const cfToken = process.env.RAYFANCY_CF_BEACON_TOKEN || "";
  const analyticsScript = cfToken
    ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${esc(cfToken)}"}'></script>`
    : "";

  next = next.replace("</head>", `${floatCss}\n</head>`);
  next = next.replace("</body>", `${floatHtml}\n${analyticsScript}\n</body>`);
  return next;
}

// 8. P3 + Official 118 Catalog: Printable / Save-as-PDF B2B Product Catalog Overview (EN + ES Bilingual)
export function buildPrintableCatalogHtml(productsData, specMatrix, contact, modularInserts = []) {
  const rows = specMatrix
    .map(
      (r) => `<tr>
<td><strong>${esc(r.series)}</strong></td>
<td>${esc(r.application)}</td>
<td>${esc(r.materials)}</td>
<td>${esc(r.finishes)}</td>
<td>${esc(r.support)}</td>
</tr>`
    )
    .join("\n");

  const modularRows = modularInserts
    .map(
      (m) => `<tr>
<td><strong>${esc(m.code)}</strong></td>
<td>${esc(m.en)}</td>
<td>${esc(m.es)}</td>
</tr>`
    )
    .join("\n");

  const cards = productsData
    .map((p) => {
      const optImg = p.image.replace(/^\/assets\/(products|company)\/([^"?]+\.(?:jpe?g))$/i, "/assets/optimized/$1/$2");
      return `<div class="sku">
<img src="${esc(optImg)}" alt="${esc(p.name)}" loading="eager">
<div>
<div class="meta">${esc(p.series)} · ${esc(p.model)}</div>
<h3>${esc(p.name)}</h3>
${p.nameEs ? `<div class="es">${esc(p.nameEs)}</div>` : ""}
<p>${esc(p.summary)}</p>
<div class="tags">${(p.features || []).map((f) => `<span>${esc(f)}</span>`).join(" ")}</div>
</div>
</div>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>RayFancy US Standard 118 Wall Switches &amp; Sockets Catalog (EN / ES)</title>
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://${esc(contact.domain)}/downloads/RayFancy-B2B-Product-Catalog-Overview.html">
<link rel="icon" type="image/png" href="/assets/brand/rayfancy-logo-mark.png">
<style>
  *{box-sizing:border-box;}
  body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:#1c1d18;background:#f4f4f2;margin:0;padding:24px;}
  .sheet{max-width:1060px;margin:0 auto;background:#fff;padding:44px 48px;border-top:6px solid #B5A27A;box-shadow:0 18px 48px rgba(0,0,0,.08);}
  .topbar{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;border-bottom:2px solid #1c1d18;padding-bottom:22px;margin-bottom:22px;}
  .brand{font-size:28px;font-weight:800;letter-spacing:.08em;}
  .kicker{color:#8a6d2f;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;margin-bottom:6px;}
  .actions{display:flex;gap:10px;flex-wrap:wrap;}
  .btn{display:inline-block;padding:10px 16px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;text-decoration:none;cursor:pointer;border:1px solid #1c1d18;background:#1c1d18;color:#fff;}
  .btn.alt{background:#fff;color:#1c1d18;}
  h1{font-size:23px;margin:6px 0 4px;}
  .sub-es{font-size:14px;font-weight:600;color:#8a6d2f;margin:0 0 8px;}
  h2{font-size:15px;letter-spacing:.08em;text-transform:uppercase;border-bottom:2px solid #B5A27A;padding-bottom:6px;margin:28px 0 14px;}
  p.lead{font-size:13.5px;color:#536271;line-height:1.55;margin:0;max-width:700px;}
  .pillars{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0 0 22px;}
  .pillar{background:#f9f9f8;border-top:3px solid #B5A27A;padding:12px 14px;}
  .pillar strong{display:block;font-size:14px;margin-bottom:4px;}
  .pillar span{font-size:11.5px;color:#536271;line-height:1.4;display:block;}
  .code-note{background:#faf6ee;border:1px solid #e7dcc4;border-left:4px solid #B5A27A;padding:12px 16px;font-size:12.5px;line-height:1.55;margin-bottom:22px;}
  table{width:100%;border-collapse:collapse;font-size:12px;margin-bottom:22px;}
  th,td{border:1px solid #e4e3da;padding:8px 10px;text-align:left;vertical-align:top;}
  th{background:#1c1d18;color:#fff;font-size:10.5px;text-transform:uppercase;letter-spacing:.06em;}
  .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;}
  .sku{display:grid;grid-template-columns:116px 1fr;gap:14px;border:1px solid #e4e3da;padding:12px;align-items:center;page-break-inside:avoid;}
  .sku img{width:116px;height:88px;object-fit:cover;background:#f9f9f8;}
  .sku .meta{font-size:10.5px;font-weight:700;color:#8a6d2f;letter-spacing:.06em;text-transform:uppercase;}
  .sku h3{font-size:13.5px;margin:3px 0 2px;}
  .sku .es{font-size:11.5px;color:#6b7280;font-style:italic;margin-bottom:5px;}
  .sku p{font-size:11.5px;color:#536271;margin:0 0 7px;line-height:1.42;}
  .tags span{display:inline-block;font-size:10px;background:#f9f9f8;border:1px solid #e4e3da;padding:2px 6px;margin:0 4px 4px 0;}
  .trade-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:24px;}
  .trade-box{background:#f9f9f8;border:1px solid #e4e3da;padding:16px;font-size:12.5px;line-height:1.65;}
  .trade-box h3{margin:0 0 8px;font-size:13px;text-transform:uppercase;letter-spacing:.08em;color:#1c1d18;}
  @media (max-width:760px){body{padding:10px;}.sheet{padding:24px 18px;}.pillars,.grid,.trade-grid{grid-template-columns:1fr;}.topbar{flex-direction:column;}}
  @media print{body{background:#fff;padding:0;}.sheet{box-shadow:none;padding:10px 14px;max-width:100%;}.actions{display:none!important;}}
</style>
</head>
<body>
<div class="sheet">
<div class="topbar">
<div>
<div class="kicker">Streamlined Export Catalog · Catálogo Resumido América Latina &amp; Global</div>
<div class="brand">RAYFANCY</div>
<h1>US Standard Wall Switches &amp; Sockets (118 Modular System)</h1>
<div class="sub-es">Interruptores y Tomacorrientes Estándar Americano (Serie 118 · 15A / 125V)</div>
<p class="lead">High-turnover model selection for residential, hospitality, commercial projects, hardware distribution, and SKD/OEM assembly.</p>
</div>
<div class="actions">
<button class="btn" onclick="window.print()">Print / Save as PDF</button>
<a class="btn alt" href="/contact#trade-inquiry">Request Quotation</a>
<a class="btn alt" href="/products">Interactive Web Catalog</a>
</div>
</div>

<div class="pillars">
<div class="pillar"><strong>4 Core Series</strong><span>A8 Frameless Skin, 118 A6 Classic, A5 Slim Flat, A2 Brushed Metal</span></div>
<div class="pillar"><strong>15A / 125V US Standard</strong><span>3-Pole Grounded, 2-Pin, MF Universal &amp; Triple Sockets</span></div>
<div class="pillar"><strong>USB-A + Type-C</strong><span>Integrated Fast Wall-Charging + RJ45, TV, TEL &amp; Dimmer</span></div>
<div class="pillar"><strong>Sistema 118 (SKD / OEM)</strong><span>Interchangeable Face Frames &amp; Function Modules</span></div>
</div>

<div class="code-note">
<strong>How to Read Model Codes / Cómo leer los códigos de modelo:</strong> Replace <strong>[X]</strong> with finish code when quoting: <strong>W</strong> = White (Blanco), <strong>G</strong> = Gray (Gris — A8/A5/A2), <strong>S</strong> = Silver (Plata — A6 only), <strong>B</strong> = Black (Negro), <strong>D</strong> = Gold (Dorado). Switch codes ending in <strong>-1</strong> denote <strong>2-Way (Conmutable)</strong> versions.
</div>

<h2>1. Series Overview &amp; Product Positioning / Resumen de Series</h2>
<table>
<thead>
<tr>
<th>Series</th>
<th>Commercial Positioning</th>
<th>Material &amp; Finish</th>
<th>Colors &amp; Code [X]</th>
<th>Key Configurations</th>
</tr>
</thead>
<tbody>
${rows}
</tbody>
</table>

<h2>2. Representative Export Model Families (${productsData.length} Online Catalog Entries)</h2>
<div class="grid">
${cards}
</div>

${
  modularRows
    ? `<h2>3. 118 Modular System — Face Frames &amp; Function Modules (SKD / Ensamble Flexible)</h2>
<p class="lead" style="margin-bottom:10px;">Face Frames available in <strong>118 A6 Classic PC (W/S/B/D)</strong> and <strong>118 A8 Style PC Skin (W/G/B/D)</strong> (Big Board, One Midboard, Two Small Boards, Small Board) paired with snap-in 118 inserts:</p>
<table>
<thead>
<tr>
<th>Base Code</th>
<th>Description (English)</th>
<th>Descripción (Español)</th>
</tr>
</thead>
<tbody>
${modularRows}
</tbody>
</table>`
    : ""
}

<div class="trade-grid">
<div class="trade-box">
<h3>Trade &amp; Customization Terms / Condiciones Comerciales</h3>
<div><strong>Standard:</strong> US Standard 118 Series (15A / 125V)</div>
<div><strong>Customization:</strong> OEM / ODM, custom laser/printed logo, inner-box &amp; master carton artwork</div>
<div><strong>Supply Formats:</strong> Complete assembled units or separate SKD Face Frames + Function Parts</div>
<div><strong>Full Catalog:</strong> Request a sample by model code and finish before ordering in bulk.</div>
</div>
<div class="trade-box">
<h3>Verified Factory Contact / Contacto de Fábrica</h3>
<div><strong>Brand / Manufacturer:</strong> RayFancy Electrical Hardware</div>
<div><strong>Factory Base:</strong> ${esc(contact.address)}</div>
<div><strong>WhatsApp / Tel:</strong> ${esc(contact.phone1)} · ${esc(contact.phone2)} · ${esc(contact.phone3)}</div>
<div><strong>Export Email:</strong> ${esc(contact.email)}</div>
<div><strong>Website:</strong> https://${esc(contact.domain)}/products</div>
</div>
</div>
</div>
</body>
</html>`;
}
