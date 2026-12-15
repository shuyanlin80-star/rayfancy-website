// SEO & GEO (Generative Engine Optimization) build module for RayFancy.
// Aligned with the official RayFancy US Standard 118 Modular System Catalog (A8, 118 A6, A5, A2, 118 SKD & Accessories).

export const LAST_MODIFIED_DATE = "2026-12-15";
function modified(config) {
  if (config.models || ["/","/resources","/products","/privacy","/contact"].includes(config.path)) return LAST_MODIFIED_DATE;
  return ["/","/projects"].includes(config.path) ? "2026-12-14" : "2026-12-13";
}

export const B2B_PROCUREMENT_FAQS = [
  {
    question: "What wall switch and socket series does RayFancy manufacture in the US Standard 118 format?",
    answer:
      "RayFancy offers four US Standard 118 series. Compare A8 for a frameless panel, A6 for a curved panel, A5 for a slim flat panel and A2 for a brushed metal finish. Match the full model code to the outlet or switch configuration you need.",
  },
  {
    question: "How do buyers read RayFancy model codes and specify colors or 2-Way switches when quoting?",
    answer:
      "Replace [X] in any catalog code (such as A8-[X]-01 or A6-[X]-08) with the finish code: W = White (Blanco), G = Gray (Gris, for A8/A5/A2), S = Silver (Plata, for A6), B = Black (Negro, for A8/A6), and D = Gold (Dorado, for A8/A6). Switch codes ending in -1 (for example A8-W-01-1) denote the 2-Way (Conmutable) version.",
  },
  {
    question: "Does RayFancy supply 118 modular face frames and functional inserts separately for SKD assembly?",
    answer:
      "Yes. Importers and regional distributors can order 118 face frames (A6 classic PC frames and A8 frameless skin frames in Big Board, One Midboard, Two Small Boards, and Small Board layouts) and snap-in 118 function modules ([W/G/B/D]118-01 through -37 covering switches, 15A/125V 3-pole/2-pin/MF sockets, USB-A+C chargers, TV, RJ45, and dimmers) separately to optimize inventory and assemble custom combinations locally.",
  },
  {
    question: "Which double wall outlets have both USB-A and USB-C ports?",
    answer:
      "A5-[X]-18 and A2-G-18 each have one USB-A port and one USB-C port. A6-[X]-18 and A8-[X]-31 list two USB ports without specifying connector types. Ask for the USB output rating and charging protocol by model before comparing charging speeds.",
  },
  {
    question: "Can buyers review physical samples and customize OEM branding before placing a bulk order?",
    answer:
      "Yes. Share your destination market (such as Latin America, North America, or Southeast Asia), target series, color codes, and estimated order quantity via the Contact inquiry form, email (rayfancycn@gmail.com), or WhatsApp to confirm physical samples, OEM logo printing, inner-box/carton packaging, and model-specific documentation.",
  },
];

export const PRODUCT_SPEC_MATRIX = [
  {
    series: "A8 Series — PC Skin Panel (Frameless)",
    application: "Flagship frameless wide-rocker line for modern residential & hotel projects",
    materials: "Matte silk-touch Polycarbonate (PC Skin), vertical LED indicator, copper-alloy contacts",
    finishes: "White (-W), Gray (-G), Black (-B), Gold (-D)",
    support: "1–4G switches, 15A/125V 3-pole & MF sockets, Dual USB, RJ45/TV/Dimmer",
  },
  {
    series: "118 A6 Series — Classic Curved PC Panel",
    application: "High-turnover classic 118 line for hardware wholesale, housing & general construction",
    materials: "Durable curved PC frame with top luminous indicator; brass & phosphor bronze internals",
    finishes: "White (-W), Silver (-S), Black (-B), Gold (-D)",
    support: "1–4G switches, single/double/triple 3-pole & MF sockets, Dual USB, OEM packaging",
  },
  {
    series: "A5 Series — Slim Flat PC (USB-A + Type-C)",
    application: "Minimalist geometric flat-frame line for contemporary apartments & commercial spaces",
    materials: "Straight slim-flat PC faceplate & housing; integrated USB-A + Type-C power modules",
    finishes: "White (-W), Gray (-G)",
    support: "1–4G switches, 15A/125V sockets, Double 3-Pole + USB-A + Type-C (-18), RJ45/TV",
  },
  {
    series: "A2 Series — Wire Drawing Brushed Metal",
    application: "High-durability architectural metal faceplate for hotels, offices & modern interiors",
    materials: "Brushed metallic front panel (Wire Drawing Metal) over PC insulating frame & copper terminals",
    finishes: "Brushed Metallic Gray (A2-G)",
    support: "1–4G switches, 15A/125V single/double sockets, USB-A + Type-C (-18), RJ45 & Dimmer",
  },
  {
    series: "118 Modular System — SKD Frames & Inserts",
    application: "Importers & regional assemblers optimizing SKU inventory with local mix-and-match",
    materials: "A6 & A8 style 118 face frames + interchangeable [W/G/B/D]118-01~37 function modules",
    finishes: "White (W), Gray (G), Silver (S, A6), Black (B), Gold (D)",
    support: "Separate supply of Big/Mid/2-Small/Small frames + switch, socket, USB A+C & AV/Data inserts",
  },
  {
    series: "Complementary NEMA & Lighting Accessories",
    application: "Hardware distribution add-ons & mixed-container procurement consolidation",
    materials: "PC / PP / PVC / ABS insulated housings with brass & phosphor bronze conductive parts",
    finishes: "Standard trade finishes & custom OEM inner-box/carton printing",
    support: "North American toggle/duplex receptacles, heavy-duty industrial plugs & E27 lamp holders",
  },
];

export const MODULAR_118_INSERTS = [
  {
    code: "[W/G/B/D]118-01 ~ 06",
    es: "Interruptores 1 a 3 módulos (Sencillo / Conmutable -1) y Pulsador de Timbre (-06)",
    en: "1–3 Gang Switch Modules (1-Way / 2-Way -1) & Door Bell Push Module (-06)",
  },
  {
    code: "[W/G/B/D]118-07 / 08 / 09 / 10",
    es: "Toma 2 Pines (-07), Toma 3 Polos 15A/125V (-08), Toma 3 Polos Regional (-09), Universal MF (-10)",
    en: "2-Pin Socket (-07), 3-Pole US Grounded 15A/125V (-08), Regional 3-Pole (-09), MF Universal (-10)",
  },
  {
    code: "[W/G/B/D]118-11 / 12",
    es: "Módulo Cargador Doble USB (-11) y Cargador Combinado USB-A + Tipo C (-12)",
    en: "Dual USB Charger Module (-11) & Combined USB-A + Type-C Module (-12)",
  },
  {
    code: "[W/G/B/D]118-13 ~ 17 / 30",
    es: "TV Coaxial (-13), Satélite (-14), Teléfono TEL (-15), Datos RJ45 (-16), Dimmer (-17), Módulo Ciego (-30)",
    en: "TV Coaxial (-13), Satellite (-14), TEL (-15), RJ45 Data (-16), Rotary Dimmer (-17), Blank Module (-30)",
  },
  {
    code: "[W/G/B/D]118-32 / 34 / 36",
    es: "Módulo Doble Toma 3 Polos (-32) y Doble 3 Polos con Carga USB / Tipo C (-34, -36)",
    en: "Double 3-Pole US Socket Module (-32) & Double 3-Pole + Integrated USB / Type-C (-34, -36)",
  },
];

export const PAGE_SEO_CONFIG = {
  "index.html": {
    path: "/",
    pageType: "WebPage",
    breadcrumbName: "Home",
    description:
      "Factory-direct US Standard 118 wall switches, 15A/125V sockets, USB-A+C outlets, and SKD modules (A8, A6, A5, A2 series) from Wenzhou, China for B2B buyers.",
    ogImage: "/assets/optimized/products/product-macro-hero.jpg",
    ogImageAlt: "RayFancy A8 Series frameless wall switch macro detail",
  },
  "products.html": {
    path: "/products",
    pageType: "CollectionPage",
    breadcrumbName: "Products",
    description:
      "Explore RayFancy US Standard 118 switches & 15A/125V sockets: A8 Frameless Skin, 118 A6 Classic, A5 Slim Flat USB-A+C, A2 Brushed Metal, and SKD frames/inserts.",
    ogImage: "/assets/optimized/products/silver-switch-hero.jpg",
    ogImageAlt: "RayFancy frameless architectural wall switch mounted on sunlit plaster wall",
  },
  "about.html": {
    path: "/about",
    pageType: "AboutPage",
    breadcrumbName: "About",
    description:
      "Explore RayFancy's Wenzhou manufacturing base, injection and assembly workshops, copper and PC material options, and factory-direct export communication.",
    ogImage: "/assets/optimized/company/about-hero-202606082237.jpeg",
    ogImageAlt: "RayFancy Wenzhou electrical hardware production facility",
  },
  "contact.html": {
    path: "/contact",
    pageType: "ContactPage",
    breadcrumbName: "Contact",
    description:
      "Contact RayFancy for 118 Series wall switch & socket samples, SKD/OEM pricing, model code matching (A8, A6, A5, A2), or bulk B2B export inquiries.",
    ogImage: "/assets/optimized/products/premium-architectural-202606080000.jpeg",
    ogImageAlt: "RayFancy US Standard 118 wall switch and grounded socket in architectural interior",
  },
  "projects.html": {
    path: "/projects",
    pageType: "CollectionPage",
    breadcrumbName: "Projects",
    description:
      "See how RayFancy 118 Series wall switches, 15A/125V sockets, and brushed metal panels support hospitality projects, commercial offices, and distributors.",
    ogImage: "/assets/optimized/products/projects-hero-lifestyle-202606080002.jpeg",
    ogImageAlt: "RayFancy wall switch and socket project applications",
  },
  "quality.html": {
    path: "/quality",
    pageType: "WebPage",
    breadcrumbName: "Quality",
    description:
      "Review RayFancy's 8-step switch inspection workflow, click-cycle and flame-retardant PC checks, sample confirmation, and model documentation.",
    ogImage: "/assets/optimized/company/quality-lab-202606082239.jpeg",
    ogImageAlt: "RayFancy switch quality testing laboratory",
  },
  "resources.html": {
    path: "/resources",
    pageType: "CollectionPage",
    breadcrumbName: "Resources",
    description:
      "Access RayFancy 118 Series product catalog PDF, model code guides, wiring & mounting references, finish swatches, and OEM packaging specifications.",
    ogImage: "/assets/optimized/products/resources-hero-202606072359.jpeg",
    ogImageAlt: "RayFancy technical resource center and finish references",
  },
  "privacy.html": {
    path: "/privacy",
    pageType: "WebPage",
    breadcrumbName: "Privacy Policy",
    description:
      "Read RayFancy's privacy policy covering B2B product inquiries, contact form security, international trade communication, and GDPR/CPRA data rights.",
    ogImage: "/assets/optimized/company/privacy-hero-secure-inquiry-20260702.jpg",
    ogImageAlt: "RayFancy B2B inquiry privacy and data protection",
  },
};

const STITCH_PROMPT_ALT_PATTERNS = [
  /Series T Toggle switches/i,
  /Minimalist architectural electrical panels/i,
  /stylized cutaway view/i,
  /toggle light switch made from aged brass/i,
  /rotary dimmer switch/i,
  /white porcelain light switch/i,
  /integrated USB-C ports/i,
  /aged bronze faceplate/i,
  /braided black fabric cable/i,
  /silent utility/i,
  /luxury brushed brass electrical switch/i,
];

// Visually verified mapping of actual photo contents on disk
const ACCURATE_ALT_BY_FILENAME = [
  ["a6-series-wall-switch-still038", "RayFancy A8 Series frameless matte black 118 wall switch with vertical LED indicator"],
  ["a2-series-wall-switch-still070", "RayFancy 118 A6 Series classic curved silver wall switch with top luminous indicator"],
  ["a8-series-wall-switch-lzk02871", "RayFancy minimalist matte black flat wall panel"],
  ["about-switch-collection-still095", "RayFancy US Standard 118 modular switch and 15A/125V socket family across A8, A6, A5, and A2 series"],
  ["power-strip-switch", "RayFancy A5 Series slim flat gray 2-gang wall switch"],
  ["lamp-holder.jpg", "RayFancy A2 Series wire-drawing brushed metal 1-gang switch + 3-pole US grounded socket (A2-G-13)"],
  ["lighting-accessory-lamp-holder", "RayFancy E27 screw lamp holder and lighting electrical accessory"],
  ["residential-socket-ecommerce", "RayFancy North American NEMA toggle switch and 15A/125V duplex wall receptacle"],
  ["commercial-socket-ecommerce", "RayFancy heavy-duty industrial NEMA plugs and locking electrical connectors"],
  ["a6-thailand-socket", "RayFancy 118 modular series lineup featuring A8, A6, A5, and A2 switches and 3-pole US sockets"],
  ["a6-1gang-switch", "RayFancy US standard toggle wall switch and duplex grounded receptacle"],
  ["a6-2gang-switch", "RayFancy industrial grade electrical plugs and connectors"],
  ["a6-3gang-switch", "RayFancy 118 modular wall switch and socket series collection"],
  ["a6-double-socket", "RayFancy A8 Series frameless gray 1-gang wall switch"],
  ["a6-double-thailand-socket", "RayFancy 118 A6 Series classic curved silver 1-gang wall switch close-up"],
  ["a6-switch-socket-combo", "RayFancy 118 A6 Series classic curved champagne gold 1-gang wall switch (A6-D-01)"],
  ["silver-switch-hero", "RayFancy A8 Series frameless gray 118 wall switch installed on wall"],
  ["product-macro-hero", "RayFancy A8 Series frameless silk-touch wall switch macro detail"],
  ["contact-reliability-closeup", "RayFancy A2 Series brushed metallic gray switch and 3-pole US socket (A2-G-13)"],
];

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function normalizeImageAlts(html) {
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    const altMatch = tag.match(/(?:^|\s)alt="([^"]*)"/i);
    if (!altMatch) {
      return tag;
    }
    const currentAlt = altMatch[1];
    const isLeftoverPrompt = STITCH_PROMPT_ALT_PATTERNS.some((re) => re.test(currentAlt));
    if (!isLeftoverPrompt) {
      return tag;
    }
    const src = tag.match(/\bsrc="([^"]*)"/i)?.[1] || "";
    const matched = ACCURATE_ALT_BY_FILENAME.find(([key]) => src.includes(key));
    const replacementAlt = matched
      ? matched[1]
      : "RayFancy US Standard 118 wall switch and electrical socket hardware";
    return tag.replace(/(\s)alt="[^"]*"/i, `$1alt="${escapeAttr(replacementAlt)}"`);
  });
}

export function normalizeInternalCleanUrls(html) {
  return html
    .replace(/href="\/index\.html(?=["#?])/gi, 'href="/')
    .replace(/href="\/(products|about|contact|projects|quality|resources|privacy)\.html(?=["#?])/gi, 'href="/$1')
    .replace(/value="\/contact\.html"/g, 'value="/contact"')
    .replace(/\|\|\s*'\/contact\.html'/g, "|| '/contact'");
}

export function injectProductSourcingGeoSection(html) {
  if (html.includes('id="b2b-sourcing-guide"')) {
    return html;
  }

  const faqHtml = B2B_PROCUREMENT_FAQS.map(
    (item, idx) => `<details class="rayfancy-geo-faq border-b border-slate-gray/15 py-5"${idx === 0 ? " open" : ""}>
<summary class="cursor-pointer list-none flex items-center justify-between gap-4 font-headline-md text-obsidian-black text-base font-semibold">
<span>${escapeAttr(item.question)}</span>
<span class="text-heritage-gold text-sm shrink-0">+</span>
</summary>
<p class="mt-3 font-body-md text-sm text-slate-gray leading-relaxed max-w-2xl">${escapeAttr(item.answer)}</p>
</details>`
  ).join("\n");

  const section = `<!-- Section 6: Restrained Single-Column Ordering FAQ -->
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-24">
<section id="b2b-sourcing-guide" aria-labelledby="rayfancy-sourcing-heading" class="mt-20 pt-16 border-t border-slate-gray/15 max-w-3xl">
<h2 id="rayfancy-sourcing-heading" class="font-headline-lg text-2xl md:text-3xl font-semibold text-obsidian-black mb-8">Ordering &amp; Technical FAQ</h2>
<p class="mb-4"><a class="underline" href="/double-wall-outlets-usb-a-usb-c">Compare double USB outlets by model</a> · <a class="underline" lang="es" href="/es-tomacorriente-doble-usb-a-tipo-c">Comparar tomacorrientes dobles con USB</a></p>
<div>
${faqHtml}
</div>
</section>
</div>`;

  if (!html.includes("</main>")) {
    throw new Error("Could not locate </main> in products.html for GEO section injection.");
  }
  return html.replace("</main>", `${section}\n</main>`);
}

function buildJsonLdGraph({ name, title, config, contact }) {
  const baseUrl = `https://${contact.domain}`;
  const pageUrl = `${baseUrl}${config.path}`;
  const orgId = `${baseUrl}/#organization`;
  const websiteId = `${baseUrl}/#website`;
  const imageUrl = `${baseUrl}${config.ogImage}`;

  const organizationNode = {
    "@type": "Organization",
    "@id": orgId,
    name: "RayFancy",
    url: `${baseUrl}/`,
    logo: {
      "@type": "ImageObject",
      url: `${baseUrl}/assets/brand/rayfancy-logo-full.png`,
    },
    image: `${baseUrl}/assets/optimized/products/product-macro-hero.jpg`,
    description:
      "Factory-direct Wenzhou, China manufacturer and exporter of US Standard 118 modular wall switches, 15A/125V grounded & universal sockets, USB-A + Type-C wall chargers, SKD face frames & function modules (A8, 118 A6, A5, A2 series), and electrical accessories.",
    email: contact.email,
    telephone: contact.phone1,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Binhai Industrial Zone",
      addressLocality: "Wenzhou",
      addressRegion: "Zhejiang",
      addressCountry: "CN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: contact.email,
        telephone: contact.phone1,
        availableLanguage: ["en", "es", "zh"],
      },
    ],
    knowsAbout: [
      "US Standard 118 Wall Switches and Sockets (15A/125V)",
      "Interruptores y Tomacorrientes Estándar Americano Serie 118",
      "A8 Frameless PC Skin Wall Switches",
      "118 A6 Classic PC Wall Switches and Outlets",
      "A5 Slim Flat USB-A and USB Type-C Wall Outlets",
      "A2 Wire Drawing Brushed Metal Architectural Switches",
      "118 Modular SKD Face Frames and Function Inserts",
    ],
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${baseUrl}/`,
    name: "RayFancy",
    inLanguage: "en",
    publisher: { "@id": orgId },
  };

  const webPageNode = {
    "@type": config.pageType,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description: config.description,
    inLanguage: config.lang || "en",
    dateModified: modified(config),
    isPartOf: { "@id": websiteId },
    about: { "@id": orgId },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: imageUrl,
    },
  };

  const graph = [organizationNode, websiteNode, webPageNode];

  if (config.path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: config.lang === "es" ? "Inicio" : "Home",
          item: `${baseUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: config.breadcrumbName,
          item: pageUrl,
        },
      ],
    });
  }

  if (config.models) {
    graph.push({
      "@type": "ItemList", numberOfItems: config.models.length,
      itemListElement: config.models.map((model, idx) => ({
        "@type":"ListItem", position:idx+1, name:model.name, url:pageUrl+"#"+model.slug
      }))
    });
  }
  if (name === "products.html") {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#catalog`,
      name: "RayFancy US Standard 118 Wall Switches, 15A/125V Sockets & Modular SKD System",
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: PRODUCT_SPEC_MATRIX.length,
      itemListElement: PRODUCT_SPEC_MATRIX.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.series,
        description: `${item.application}. Structure: ${item.materials}. Colors: ${item.finishes}. Range: ${item.support}.`,
        url: baseUrl + (Object.values(PAGE_SEO_CONFIG).find(c => c.lang === "en" && item.series.includes(c.breadcrumbName+" Series"))?.path || (item.series.startsWith("118 Modular") ? "/products#modular-118-system" : "/products#other-accessories")),
      })),
    });

    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: B2B_PROCUREMENT_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  if (name === "quality.html") {
    const steps = [
      "Incoming Material Check: Key parts are checked against the confirmed product model.",
      "Housing and Panel Review: Surface, color, logo, and edge quality are reviewed.",
      "Terminal Fit Check: Terminals and conductive parts are checked for stable fit.",
      "Switch Feel Test: Click feel, movement, and reset response are tested.",
      "Electrical Function Test: Samples are connected to confirm basic on/off function.",
      "Load and Heat Review: Selected models can be reviewed under agreed test conditions.",
      "Packaging Inspection: Labels, cartons, and OEM details are checked before shipment.",
      "Final Random Check: Finished goods are randomly reviewed before release.",
    ];
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#qc-process`,
      name: "RayFancy 8-Step Switch Quality Inspection Process",
      numberOfItems: steps.length,
      itemListElement: steps.map((step, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: step.split(":")[0],
        description: step,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function applySeoAndGeoOptimization(html, name, contact) {
  const config = PAGE_SEO_CONFIG[name];
  if (!config) {
    throw new Error(`Missing SEO/GEO configuration for page: ${name}`);
  }

  let next = html;
  if (name === "products.html") {
    next = injectProductSourcingGeoSection(next);
  }

  next = normalizeImageAlts(next);
  next = normalizeInternalCleanUrls(next);

  const titleMatch = next.match(/<title>([\s\S]*?)<\/title>/i);
  if (!titleMatch) {
    throw new Error(`Missing <title> tag in ${name}`);
  }
  const title = titleMatch[1].trim();
  const baseUrl = `https://${contact.domain}`;
  const canonicalUrl = `${baseUrl}${config.path}`;
  const ogImageUrl = `${baseUrl}${config.ogImage}`;

  next = next
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, "")
    .replace(/<meta\s+name="robots"[^>]*>\s*/gi, "")
    .replace(/<meta\s+property="og:[^"]+"[^>]*>\s*/gi, "")
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="icon"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="apple-touch-icon"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="alternate"\s+type="text\/plain"[^>]*>\s*/gi, "")
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, "");

  const jsonLd = JSON.stringify(buildJsonLdGraph({ name, title, config, contact })).replace(/</g, "\\u003c");

  const metaBlock = [
    `<meta name="description" content="${escapeAttr(config.description)}">`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`,
    `<meta name="msvalidate.01" content="85918C6CCDB97DD0DB3D6AE539C260DB">`,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}">`,
    `<link rel="icon" type="image/png" href="/assets/brand/rayfancy-logo-mark.png">`,
    `<link rel="apple-touch-icon" href="/assets/brand/rayfancy-logo-mark.png">`,
    `<link rel="alternate" type="text/plain" href="${baseUrl}/llms.txt" title="RayFancy LLM Context">`,
    `<link rel="alternate" type="text/plain" href="${baseUrl}/llms-full.txt" title="RayFancy Full LLM Reference">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="RayFancy">`,
    `<meta property="og:locale" content="${config.lang === "es" ? "es_419" : "en_US"}">`,
    `<meta property="og:title" content="${escapeAttr(title)}">`,
    `<meta property="og:description" content="${escapeAttr(config.description)}">`,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}">`,
    `<meta property="og:image" content="${escapeAttr(ogImageUrl)}">`,
    `<meta property="og:image:alt" content="${escapeAttr(config.ogImageAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeAttr(title)}">`,
    `<meta name="twitter:description" content="${escapeAttr(config.description)}">`,
    `<meta name="twitter:image" content="${escapeAttr(ogImageUrl)}">`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join("\n");

  return next.replace("</head>", `${metaBlock}\n</head>`);
}

export function buildRobotsTxt(contact) {
  const aiBots = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-Web",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
    "Bingbot",
  ];

  const lines = [
    "# RayFancy robots.txt — Search & Generative Engine (GEO) Crawl Policy",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
  ];

  for (const bot of aiBots) {
    lines.push(`User-agent: ${bot}`);
    lines.push("Allow: /");
    lines.push("Disallow: /api/");
    lines.push("");
  }

  lines.push(`Sitemap: https://${contact.domain}/sitemap.xml`);
  lines.push("");
  return lines.join("\n");
}

export function buildSitemapXml(contact) {
  const baseUrl = `https://${contact.domain}`;
  const urls = Object.values(PAGE_SEO_CONFIG)
    .map(
      (cfg) =>
        `  <url>\n    <loc>${baseUrl}${cfg.path}</loc>\n    <lastmod>${modified(cfg)}</lastmod>\n  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildLlmsTxt(contact) {
  const base = `https://${contact.domain}`;
  return [
    "# RayFancy",
    ...seriesLinks(base),
    "",
    "> RayFancy is a Wenzhou, China factory-direct manufacturer and B2B exporter of US Standard 118 modular wall switches and 15A/125V wall sockets (Interruptores y Tomacorrientes Estándar Americano Serie 118) across 4 core series — A8 Frameless PC Skin, 118 A6 Classic Curved PC, A5 Slim Flat PC (USB-A + Type-C), and A2 Wire Drawing Brushed Metal — plus separate 118 SKD face frames & function modules and electrical accessories.",
    "",
    "## Core Pages",
    `- [Home](${base}/): Overview of RayFancy B2B electrical hardware supply, Wenzhou factory communication, and global export channels.`,
    `- [US Standard 118 Products & SKD Catalog](${base}/products): A8, 118 A6, A5 (USB-A+C), and A2 Brushed Metal series, [X] color-code configurator, 118 SKD modular inserts table, and B2B procurement FAQ.`,
    `- [Official US Standard 118 Catalog (PDF)](${base}/downloads/RayFancy-US-118-Series-Catalog.pdf): Complete 7-page EN/ES illustrated specification & model code catalog (A8, 118 A6, A5, A2, and 118 SKD frames/modules).`,
    `- [Printable B2B Product Catalog Summary](${base}/downloads/RayFancy-B2B-Product-Catalog-Overview.html): Streamlined web-printable directory for Americas, LATAM, and regional importers.`,
    `- [Quality & 8-Step Inspection](${base}/quality): 8-step switch quality inspection workflow, click-cycle & flame-retardant PC checks, and model documentation.`,
    `- [Technical Resource Center](${base}/resources): Catalog overview, dimension & wiring schematics, physical finish swatches, and OEM packaging templates.`,
    `- [Projects & Buyer Channels](${base}/projects): Hospitality sample programs, commercial project supply, and residential distributor programs.`,
    `- [About RayFancy](${base}/about): Wenzhou manufacturing workshops (machining, press, injection, assembly, packing) and copper/PC material capabilities.`,
    `- [Contact & Trade Inquiry](${base}/contact): Online B2B inquiry form, direct export email, WhatsApp contacts, and Wenzhou factory address.`,
    "",
    "## Extended Context for AI Agents",
    `- [Full Reference Bundle](${base}/llms-full.txt): Bilingual model links and US Standard 118 catalog codes (A8, A6, A5, A2, [W/G/B/D]118-01~37 SKD modules), how-to-read [X] color codes, 8-step QC workflow, and verified contact channels.`,
    "",
    "## Verified Trade Contact",
    `- Email: ${contact.email}`,
    `- WhatsApp: ${contact.phone1} / ${contact.phone2} / ${contact.phone3}`,
    `- Location: ${contact.address}`,
    `- Inquiry Form: ${base}/contact`,
    "",
  ].join("\n");
}

function modelReferences(base) {
  const pages = Object.values(PAGE_SEO_CONFIG).filter(c => c.models && /^A[2568]$/.test(c.breadcrumbName));
  const rows = [];
  for (const page of pages.filter(c => c.lang === "en")) {
    const es = pages.find(c => c.lang === "es" && c.breadcrumbName === page.breadcrumbName);
    rows.push("", "### " + page.breadcrumbName);
    for (const model of page.models) {
      const translated = es?.models.find(m => m.slug === model.slug);
      if (!translated || translated.name.split(" · ")[0] !== model.name.split(" · ")[0]) throw Error("Missing model translation: " + model.slug);
      rows.push("- " + model.name + " / " + translated.name.split(" · ").slice(1).join(" · ") +
        " — [EN](" + base + page.path + "#" + model.slug + ") · [ES](" + base + es.path + "#" + model.slug + ")");
    }
  }
  return rows;
}

function seriesLinks(base) {
  return Object.values(PAGE_SEO_CONFIG).filter(c => c.models).map(c =>
    `- [${c.breadcrumbName} · ${c.lang}](${base}${c.path}): ${c.description}`);
}

export function buildLlmsFullTxt(contact) {
  const base = `https://${contact.domain}`;
  const tableRows = PRODUCT_SPEC_MATRIX.map(
    (r) => `| ${r.series} | ${r.application} | ${r.materials} | ${r.finishes} | ${r.support} |`
  ).join("\n");

  const modularRows = MODULAR_118_INSERTS.map(
    (m) => `| ${m.code} | ${m.en} | ${m.es} |`
  ).join("\n");

  const faqBlocks = B2B_PROCUREMENT_FAQS.map(
    (f) => `### ${f.question}\n${f.answer}`
  ).join("\n\n");

  return [
    "# RayFancy — Complete US Standard 118 Wall Switches, Sockets & SKD Catalog Reference",
    "",
    "> Factory-direct US Standard 118 modular wall switches & 15A/125V sockets (Interruptores y Tomacorrientes Estándar Americano Serie 118) from Wenzhou, Zhejiang, China. Prepared for Americas, LATAM, and global distributors, project contractors, and SKD/OEM buyers.",
    "",
    `Last Updated: ${LAST_MODIFIED_DATE}`,
    ...seriesLinks(base),
    `Canonical Website: ${base}/`,
    "",
    "## 1. System Standard & How to Read Model Codes",
    "- **Core Format**: US Standard 118 modular system. Check ratings by model. AC outlet ratings do not describe USB output.",
    "- **Color Code `[X]` Rule**: Replace `[X]` with the desired color code when quoting:",
    "  - `W` = White (Blanco — A8, A6, A5, 118 Modules)",
    "  - `G` = Gray / Metallic Gray (Gris — A8, A5, A2, 118 Modules)",
    "  - `S` = Silver (Plata — 118 A6 Series)",
    "  - `B` = Matte Black (Negro — A8, A6, 118 Modules)",
    "  - `D` = Champagne Gold (Dorado — A8, A6, 118 Modules)",
    "- **2-Way Switch Suffix (`-1`)**: Switch model codes ending in `-1` indicate the 2-Way (Conmutable) version (e.g., `A8-W-01` = 1-Gang 1-Way White; `A8-W-01-1` = 1-Gang 2-Way White).",
    "",
    "## 2. Series Overview & Specification Matrix",
    "",
    "| Series / System | Commercial Positioning | Panel & Internal Structure | Colors & Code [X] | Configurations & OEM |",
    "| --- | --- | --- | --- | --- |",
    tableRows,
    "",
    "## 3. Online models / Modelos en línea",
    ...modelReferences(base),
    "",
    "### Additional catalog codes and variants",
    "- **A8 Series — PC Skin Panel (Frameless Silk-Touch, W/G/B/D)**:",
    "  - Switches: `A8-[X]-01 / 01-1` (1-Gang), `A8-[X]-03 / 03-1` (2-Gang), `A8-[X]-04 / 04-1` (3-Gang), `A8-[X]-05 / 05-1` (4-Gang), `A8-[X]-06` (Door Bell).",
    "  - Sockets & Combos: `A8-[X]-09` (3-Pole US 15A/125V), `A8-[X]-08` (MF Universal), `A8-[X]-14 / 14-1` (1G Switch + 3-Pole), `A8-[X]-16 / 16-1` (1G Switch + MF), `A8-[X]-28` (Double 3-Pole), `A8-[X]-20` (3-Pole + Dual USB), `A8-[X]-31` (Double 3-Pole + 2 USB).",
    "  - Data, AV & Controls: `A8-[X]-33` (TV Coaxial / SAT `-36`), `A8-[X]-35` (RJ45 Data / TEL `-34`), `A8-[X]-37 / 38` (Rotary Dimmer / Fan Speed Control).",
    "- **118 A6 Series — Classic Curved PC Material Panel (W/S/B/D)**:",
    "  - Switches: `A6-[X]-01 / 01-1` (1-Gang), `A6-[X]-03 / 03-1` (2-Gang), `A6-[X]-04 / 04-1` (3-Gang; 4G: `-05`), `A6-[X]-06` (Door Bell).",
    "  - Sockets & USB: `A6-[X]-08` (3-Pole US 15A/125V), `A6-[X]-10` (MF Universal), `A6-[X]-13 / 13-1` (1G Switch + 3-Pole), `A6-[X]-16` (Double 3-Pole), `A6-[X]-31` (Triple 3-Pole), `A6-[X]-18` (Double 3-Pole + 2 USB), `A6-[X]-22` (3-Pole + 2 USB), `A6-[X]-35` (RJ45 / TV `-33` / TEL `-34`).",
    "- **A5 Series — Slim Flat PC Panel with USB-A + Type-C (W/G)**:",
    "  - Switches & Sockets: `A5-[X]-01 / 01-1` (1-Gang), `A5-[X]-03 / 03-1` (2-Gang), `A5-[X]-04 / 04-1` (3-Gang; 4G: `-05`), `A5-[X]-08` (3-Pole 15A/125V), `A5-[X]-13 / 13-1` (1G Switch + 3-Pole), `A5-[X]-16` (Double 3-Pole).",
    "  - USB-C Charging & Data: `A5-[X]-18` (Double 3-Pole + USB-A + Type-C), `A5-[X]-22` (3-Pole + Dual USB), `A5-[X]-35` (RJ45 / TV `-33` / TEL `-34`).",
    "- **A2 Series — Wire Drawing Brushed Metal Panel (Metallic Gray `A2-G`)**:",
    "  - Switches & Sockets: `A2-G-01 / 01-1` (1-Gang), `A2-G-03 / 03-1` (2-Gang), `A2-G-04 / 04-1` (3-Gang; 4G: `-05`), `A2-G-08` (3-Pole 15A/125V), `A2-G-13 / 13-1` (1G Switch + 3-Pole), `A2-G-16` (Double 3-Pole).",
    "  - USB-C, Data & Dimmer: `A2-G-18` (Double 3-Pole + USB-A + Type-C), `A2-G-22` (3-Pole + Dual USB), `A2-G-35` (RJ45 / TV `-33` / Dimmer `-37`).",
    "",
    "## 4. 118 Modular System — Face Frames & Function Inserts (SKD Supply)",
    "- **Face Frames**: 118 A6 PC Material Frames (White/Silver/Black/Gold) and 118 A8 Style PC Skin Frames (White/Gray/Black/Gold) in Big Board, One Midboard, Two Small Boards, and Small Board window formats.",
    "",
    "| Base Module Code | Function Description (English) | Descripción Comercial (Español) |",
    "| --- | --- | --- |",
    modularRows,
    "",
    "## 5. 8-Step Switch Quality Inspection Workflow",
    "1. Incoming Material Check -> 2. Housing & Panel Review -> 3. Terminal Fit Check -> 4. Switch Feel Test -> 5. Electrical Function Test -> 6. Load & Heat Review -> 7. OEM Packaging Inspection -> 8. Final Random Check.",
    "",
    "## 6. Frequently Asked Procurement Questions",
    "",
    faqBlocks,
    "",
    "## 7. Verified Factory & Export Contact",
    `- **Online Trade Inquiry Form**: ${base}/contact`,
    `- **Direct Export Email**: ${contact.email}`,
    `- **WhatsApp Lines**: ${contact.phone1} / ${contact.phone2} / ${contact.phone3}`,
    `- **Manufacturing Base**: ${contact.address}`,
    "",
  ].join("\n");
}
