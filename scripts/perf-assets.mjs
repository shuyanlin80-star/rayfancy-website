// Performance & Asset Optimization Module (P2)
// 1. Promotes Stitch data-alt="" attributes to real accessible alt="" attributes
// 2. Rewrites opaque large PNG references to pre-compressed /assets/optimized/*.jpg
// 3. Reads exact pixel width/height from PNG & JPEG binary headers (zero dependencies) and injects width/height on all <img> tags to eliminate CLS
// 4. Replaces Google Material Symbols Outlined (~250KB external font) with crisp inline 24x24 SVGs

import { readFile } from "node:fs/promises";
import path from "node:path";

const SVG_PATHS = {
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  add: '<path d="M12 5v14M5 12h14"/>',
  arrow_forward: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/>',
  download: '<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"/>',
  file_download: '<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 7l9 6 9-6"/>',
  call: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.2a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92z"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.2a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92z"/>',
  language: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18"/>',
  public: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  location_on: '<path d="M12 21s-7-5.7-7-11a7 7 0 1 1 14 0c0 5.3-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  verified: '<path d="M12 3l7 3v6c0 4.5-3 7.9-7 9-4-1.1-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  offline_pin: '<circle cx="12" cy="12" r="9"/><path d="M8.5 11.5l2.3 2.3 4.7-4.7M8 16.5h8"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
  sync: '<path d="M21 12a9 9 0 0 0-15.4-6.4L3 8m0-5v5h5M3 12a9 9 0 0 0 15.4 6.4L21 16m0 5v-5h-5"/>',
  local_fire_department: '<path d="M12 3c1.5 3.5 5 5.2 5 9.5a5 5 0 0 1-10 0c0-2.4 1.3-4.2 2.5-5.5 0 2 1.5 2.5 1.5 2.5S11 6.5 12 3z"/>',
  architecture: '<path d="M12 3l1.5 4.5M12 7.5L7 21m5-13.5L17 21M8.8 15h6.4"/>',
  description: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6z"/><path d="M14 3v6h6M8 13h8M8 17h6"/>',
  construction: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2-2 2.3-2.3z"/>',
  schema: '<rect x="4" y="3" width="5" height="4"/><rect x="4" y="10" width="5" height="4"/><rect x="4" y="17" width="5" height="4"/><rect x="15" y="10" width="5" height="4"/><path d="M9 5h3v14H9M9 12h6"/>',
  square_foot: '<path d="M4 4v16h16L4 4zm3 8.5L11.5 17H7v-4.5z"/>',
  home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/>',
  apartment: '<rect x="4" y="3" width="10" height="18"/><path d="M14 9h6v12h-6M7 7h1m3 0h1M7 11h1m3 0h1M7 15h1m3 0h1m4-2h1m0 4h1"/>',
  hotel: '<path d="M3 7v13M21 11v9M3 16h18M7 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm4-3h8a2 2 0 0 1 2 2v4H11v-6z"/>',
  factory: '<path d="M3 21V10l6 3V10l6 3V6h6v15H3zm4-4h2m4 0h2m4 0h2"/>',
  precision_manufacturing: '<path d="M6 21h12M9 21v-4h6v4M12 17v-5l5-4-2-3-5 4-4-2-1 2 7 3.5"/>',
  history_edu: '<path d="M6 4h11a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2zm3 5h6m-6 4h6"/>',
  touch_app: '<path d="M9 11V6a2 2 0 1 1 4 0v5m0-2a2 2 0 0 1 2 2v1a2 2 0 0 1 2 2v3a5 5 0 0 1-5 5h-2a5 5 0 0 1-4.3-2.5L4 16.5a1.5 1.5 0 0 1 2-2.1L9 16v-5z"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.3 13.2l7.4 4.5M15.7 6.3l-7.4 4.5"/>',
  hub: '<circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M9.7 10L6.6 7.4M14.3 10l3.1-2.6M9.7 14l-3.1 2.6M14.3 14l3.1 2.6"/>',
  camera: '<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8.5 6L10 4h4l1.5 2"/>',
};

function parsePngSize(buf) {
  if (buf.length < 24 || buf[0] !== 0x89 || buf[1] !== 0x50) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function parseJpegSize(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = buf[offset + 1];
    if (marker === 0xff) {
      offset++;
      continue;
    }
    if (marker === 0xd8 || marker === 0xd9) {
      offset += 2;
      continue;
    }
    const len = buf.readUInt16BE(offset + 2);
    if (
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf)
    ) {
      return {
        height: buf.readUInt16BE(offset + 5),
        width: buf.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + len;
  }
  return null;
}

export async function buildImageDimensionsMap(publicDir) {
  const cache = new Map();
  return async function getDimensions(assetUrl) {
    const cleanRel = assetUrl.split("?")[0];
    if (!cleanRel.startsWith("/assets/")) return null;
    if (cache.has(cleanRel)) return cache.get(cleanRel);
    const fullPath = path.join(publicDir, cleanRel);
    try {
      const buf = await readFile(fullPath);
      const size = parsePngSize(buf) || parseJpegSize(buf) || null;
      cache.set(cleanRel, size);
      return size;
    } catch {
      cache.set(cleanRel, null);
      return null;
    }
  };
}

export function promoteDataAltAndOpaquePngs(html) {
  let next = html
    // Rewrite the 2 opaque heavy PNGs (1.73 MB total) to their compressed optimized JPEGs (~140 KB total)
    .replace(
      /\/assets\/company\/privacy-hero-secure-inquiry-20260702\.png/g,
      "/assets/optimized/company/privacy-hero-secure-inquiry-20260702.jpg"
    )
    .replace(
      /\/assets\/products\/a8-series-wall-switch-lzk02871\.png/g,
      "/assets/optimized/products/a8-series-wall-switch-lzk02871.jpg"
    );

  // Ensure every <img> that only had data-alt="..." gets a real accessible alt="..." attribute, then strip dead data-alt bloat
  next = next.replace(/<img\b[^>]*>/gi, (tag) => {
    let updated = tag;
    const hasRealAlt = /(?:^|\s)alt="[^"]*"/i.test(updated);
    if (!hasRealAlt) {
      const dataAlt = updated.match(/\bdata-alt="([^"]*)"/i)?.[1];
      const fallbackAlt = dataAlt || "RayFancy electrical hardware product";
      updated = updated.replace("<img", `<img alt="${fallbackAlt.replace(/"/g, "&quot;")}"`);
    }
    return updated.replace(/\s+data-alt="[^"]*"/gi, "");
  });

  return next;
}

export async function injectImageDimensions(html, getDimensions) {
  const matches = [...html.matchAll(/<img\b[^>]*>/gi)];
  let next = html;
  for (const match of matches) {
    const tag = match[0];
    if (/\bwidth="/i.test(tag) && /\bheight="/i.test(tag)) continue;
    const src = tag.match(/\bsrc="([^"]+)"/i)?.[1];
    if (!src) continue;
    const dims = await getDimensions(src);
    if (!dims) continue;
    const updated = tag.replace("<img", `<img width="${dims.width}" height="${dims.height}"`);
    next = next.replace(tag, updated);
  }
  return next;
}

export function inlineMaterialSymbolsAsSvg(html) {
  // Remove external Google Material Symbols Outlined font stylesheet (~250KB blocking font)
  let next = html
    .replace(/<link[^>]+href="[^"]*Material\+Symbols\+Outlined[^"]*"[^>]*>\s*/gi, "")
    .replace(
      "</style>",
      `\n  svg.rayfancy-inline-icon{display:inline-block;width:1em;height:1em;font-size:24px;vertical-align:middle;flex-shrink:0;stroke:currentColor;fill:none;stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round;}\n  svg.rayfancy-inline-icon.text-sm{font-size:16px;}\n  svg.rayfancy-inline-icon.text-\\[18px\\]{font-size:18px;}\n</style>`
    );

  next = next.replace(
    /<span([^>]*\bmaterial-symbols-outlined\b[^>]*)>([\s\S]*?)<\/span>/gi,
    (full, attrs, rawName) => {
      const iconName = rawName.trim();
      const innerPath = SVG_PATHS[iconName];
      if (!innerPath) return full;
      const clsMatch = attrs.match(/\bclass="([^"]*)"/i);
      const rawClass = clsMatch ? clsMatch[1] : "";
      const cleanedClass = rawClass.replace(/\bmaterial-symbols-outlined\b/g, "rayfancy-inline-icon").trim();
      const styleMatch = attrs.match(/\bstyle="([^"]*)"/i);
      const styleAttr = styleMatch ? ` style="${styleMatch[1]}"` : "";
      return `<svg class="${cleanedClass}"${styleAttr} viewBox="0 0 24 24" aria-hidden="true" focusable="false">${innerPath}</svg>`;
    }
  );

  return next;
}
