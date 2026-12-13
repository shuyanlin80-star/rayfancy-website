// Zero-Dependency Build-Time Tailwind v3 Static CSS Compiler for RayFancy (P2)
// Replaces blocking <script src="https://cdn.tailwindcss.com"> (~380KB runtime JS)
// with a ~22KB precompiled static stylesheet (/assets/site-tailwind.css).
// Strict completeness check: throws an error at build time if ANY non-custom class is unrecognized.

const COLORS = {
  transparent: "transparent",
  current: "currentColor",
  white: "#ffffff",
  black: "#000000",
  primary: "#1c1d18",
  "primary-container": "#31322c",
  "primary-fixed": "#e4e3da",
  "primary-fixed-dim": "#c7c7be",
  "on-primary": "#ffffff",
  "on-primary-container": "#9a9a92",
  "on-primary-fixed": "#1b1c17",
  "on-primary-fixed-variant": "#464741",
  "inverse-primary": "#c7c7be",
  secondary: "#51606f",
  "secondary-container": "#d4e4f6",
  "secondary-fixed": "#d4e4f6",
  "secondary-fixed-dim": "#b9c8da",
  "on-secondary": "#ffffff",
  "on-secondary-container": "#576675",
  "on-secondary-fixed": "#0d1d2a",
  "on-secondary-fixed-variant": "#394857",
  tertiary: "#261b01",
  "tertiary-container": "#3c3011",
  "tertiary-fixed": "#f6e0b4",
  "tertiary-fixed-dim": "#d9c49a",
  "on-tertiary": "#ffffff",
  "on-tertiary-container": "#aa9770",
  "on-tertiary-fixed": "#251a01",
  "on-tertiary-fixed-variant": "#534525",
  error: "#ba1a1a",
  "error-container": "#ffdad6",
  "on-error": "#ffffff",
  "on-error-container": "#93000a",
  surface: "#f9f9f9",
  "surface-dim": "#dadada",
  "surface-bright": "#f9f9f9",
  "surface-tint": "#5e5f58",
  "surface-variant": "#e2e2e2",
  "surface-container-lowest": "#ffffff",
  "surface-container-low": "#f3f3f4",
  "surface-container": "#eeeeee",
  "surface-container-high": "#e8e8e8",
  "surface-container-highest": "#e2e2e2",
  "on-surface": "#1a1c1c",
  "on-surface-variant": "#464741",
  "inverse-surface": "#2f3131",
  "inverse-on-surface": "#f0f1f1",
  background: "#f9f9f9",
  "on-background": "#1a1c1c",
  outline: "#777770",
  "outline-variant": "#c7c7be",
  "heritage-gold": "#B5A27A",
  "slate-gray": "#536271",
  "off-white": "#F9F9F8",
  "obsidian-black": "#000000",
};

const SPACING = {
  0: "0px",
  px: "1px",
  "0.5": "0.125rem",
  1: "0.25rem",
  "1.5": "0.375rem",
  2: "0.5rem",
  "2.5": "0.625rem",
  3: "0.75rem",
  "3.5": "0.875rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  7: "1.75rem",
  8: "2rem",
  9: "2.25rem",
  10: "2.5rem",
  11: "2.75rem",
  12: "3rem",
  14: "3.5rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  28: "7rem",
  32: "8rem",
  36: "9rem",
  40: "10rem",
  44: "11rem",
  48: "12rem",
  52: "13rem",
  56: "14rem",
  60: "15rem",
  64: "16rem",
  72: "18rem",
  80: "20rem",
  96: "24rem",
  base: "8px",
  gutter: "24px",
  "container-max": "1280px",
  "margin-desktop": "64px",
  "margin-mobile": "20px",
  "section-gap": "120px",
  full: "100%",
  "1/2": "50%",
  auto: "auto",
};

const MAX_WIDTH = {
  none: "none",
  xs: "20rem",
  sm: "24rem",
  md: "28rem",
  lg: "32rem",
  xl: "36rem",
  "2xl": "42rem",
  "3xl": "48rem",
  "4xl": "56rem",
  "5xl": "64rem",
  "6xl": "72rem",
  "7xl": "80rem",
  full: "100%",
  "container-max": "1280px",
};

const FONT_FAMILIES = {
  "headline-md": "Montserrat, sans-serif",
  "label-md": "Montserrat, sans-serif",
  "headline-lg-mobile": "Montserrat, sans-serif",
  "headline-lg": "Montserrat, sans-serif",
  "body-lg": '"Open Sans", sans-serif',
  "label-caps": "Montserrat, sans-serif",
  "body-md": '"Open Sans", sans-serif',
  "display-lg": "Montserrat, sans-serif",
};

const CUSTOM_TEXT_SIZES = {
  "headline-md": { size: "24px", lh: "32px", fw: "600" },
  "label-md": { size: "14px", lh: "20px", fw: "600" },
  "headline-lg-mobile": { size: "32px", lh: "40px", fw: "600" },
  "headline-lg": { size: "40px", lh: "48px", ls: "-0.01em", fw: "600" },
  "body-lg": { size: "18px", lh: "28px", fw: "400" },
  "label-caps": { size: "12px", lh: "16px", ls: "0.1em", fw: "700" },
  "body-md": { size: "16px", lh: "24px", fw: "400" },
  "display-lg": { size: "64px", lh: "72px", ls: "-0.02em", fw: "700" },
  xs: { size: "0.75rem", lh: "1rem" },
  sm: { size: "0.875rem", lh: "1.25rem" },
  base: { size: "1rem", lh: "1.5rem" },
  lg: { size: "1.125rem", lh: "1.75rem" },
  xl: { size: "1.25rem", lh: "1.75rem" },
  "2xl": { size: "1.5rem", lh: "2rem" },
  "3xl": { size: "1.875rem", lh: "2.25rem" },
  "4xl": { size: "2.25rem", lh: "2.5rem" },
  "5xl": { size: "3rem", lh: "1" },
  "6xl": { size: "3.75rem", lh: "1" },
};

const BREAKPOINTS = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
};

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

function resolveColor(token, opacityVar = null) {
  let name = token;
  let alpha = null;
  if (token.includes("/")) {
    const parts = token.split("/");
    name = parts[0];
    const pct = Number(parts[1]);
    if (!Number.isNaN(pct)) alpha = pct / 100;
  }
  if (name.startsWith("[") && name.endsWith("]")) {
    const raw = name.slice(1, -1);
    if (alpha !== null && raw.startsWith("#")) {
      return `rgba(${hexToRgb(raw)}, ${alpha})`;
    }
    return raw;
  }
  const hex = COLORS[name];
  if (!hex) return null;
  if (hex === "transparent" || hex === "currentColor") return hex;
  if (alpha !== null) {
    return `rgba(${hexToRgb(hex)}, ${alpha})`;
  }
  if (opacityVar) {
    return `rgba(${hexToRgb(hex)}, var(${opacityVar}, 1))`;
  }
  return hex;
}

function resolveSpace(token) {
  if (token.startsWith("[") && token.endsWith("]")) {
    return token.slice(1, -1).replace(/_/g, " ");
  }
  if (Object.prototype.hasOwnProperty.call(SPACING, token)) {
    return SPACING[token];
  }
  return null;
}

function escapeCssSelector(cls) {
  return cls.replace(/([^a-zA-Z0-9_-])/g, "\\$1");
}

function compileBaseUtility(base) {
  // Arbitrary property e.g. [font-family:Azonix,Montserrat,Arial,sans-serif]
  if (base.startsWith("[") && base.endsWith("]") && base.includes(":")) {
    const idx = base.indexOf(":");
    const prop = base.slice(1, idx);
    const val = base.slice(idx + 1, -1).replace(/_/g, " ");
    return `${prop}:${val};`;
  }

  // Negative spacing / inset / translate
  let neg = false;
  let token = base;
  if (base.startsWith("-")) {
    neg = true;
    token = base.slice(1);
  }
  const sign = (val) => (neg ? (val === "0px" ? "0px" : `calc(${val} * -1)`) : val);

  // Display & position
  const simpleMap = {
    block: "display:block;",
    "inline-block": "display:inline-block;",
    "inline-flex": "display:inline-flex;",
    flex: "display:flex;",
    grid: "display:grid;",
    hidden: "display:none;",
    relative: "position:relative;",
    absolute: "position:absolute;",
    fixed: "position:fixed;",
    sticky: "position:sticky;",
    "inset-0": "inset:0px;",
    "flex-row": "flex-direction:row;",
    "flex-col": "flex-direction:column;",
    "flex-wrap": "flex-wrap:wrap;",
    "flex-1": "flex:1 1 0%;",
    "flex-grow": "flex-grow:1;",
    "flex-shrink-0": "flex-shrink:0;",
    "shrink-0": "flex-shrink:0;",
    "items-start": "align-items:flex-start;",
    "items-end": "align-items:flex-end;",
    "items-center": "align-items:center;",
    "items-baseline": "align-items:baseline;",
    "self-auto": "align-self:auto;",
    "self-start": "align-self:flex-start;",
    "self-end": "align-self:flex-end;",
    "self-center": "align-self:center;",
    "justify-start": "justify-content:flex-start;",
    "justify-end": "justify-content:flex-end;",
    "justify-center": "justify-content:center;",
    "justify-between": "justify-content:space-between;",
    "align-top": "vertical-align:top;",
    "text-left": "text-align:left;",
    "text-center": "text-align:center;",
    "text-right": "text-align:right;",
    uppercase: "text-transform:uppercase;",
    italic: "font-style:italic;",
    underline: "text-decoration-line:underline;",
    "list-none": "list-style-type:none;",
    "appearance-none": "-webkit-appearance:none;appearance:none;",
    "outline-none": "outline:2px solid transparent;outline-offset:2px;",
    "resize-none": "resize:none;",
    "cursor-pointer": "cursor:pointer;",
    "whitespace-nowrap": "white-space:nowrap;",
    "overflow-hidden": "overflow:hidden;",
    "overflow-x-auto": "overflow-x:auto;",
    "overflow-x-hidden": "overflow-x:hidden;",
    "object-cover": "object-fit:cover;",
    "object-contain": "object-fit:contain;",
    "aspect-square": "aspect-ratio:1 / 1;",
    "aspect-[4/3]": "aspect-ratio:4 / 3;",
    "aspect-[4/5]": "aspect-ratio:4 / 5;",
    "aspect-[16/10]": "aspect-ratio:16 / 10;",
    "backdrop-blur-sm": "-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);",
    "backdrop-blur-md": "-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);",
    "border-collapse": "border-collapse:collapse;",
    antialiased: "-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;",
    "font-normal": "font-weight:400;",
    "font-semibold": "font-weight:600;",
    "font-bold": "font-weight:700;",
    "leading-none": "line-height:1;",
    "leading-tight": "line-height:1.25;",
    "leading-relaxed": "line-height:1.625;",
    "tracking-tighter": "letter-spacing:-0.05em;",
    "tracking-normal": "letter-spacing:0em;",
    "tracking-wider": "letter-spacing:0.05em;",
    "tracking-widest": "letter-spacing:0.1em;",
    "rounded-none": "border-radius:0px;",
    "rounded-full": "border-radius:9999px;",
    "rounded-lg": "border-radius:0.25rem;",
    "rounded-xl": "border-radius:0.5rem;",
    rounded: "border-radius:0.125rem;",
    "shadow-sm": "box-shadow:0 1px 2px 0 rgba(0,0,0,0.05);",
    "shadow-md": "box-shadow:0 4px 6px -1px rgba(0,0,0,0.1),0 2px 4px -2px rgba(0,0,0,0.1);",
    "shadow-2xl": "box-shadow:0 25px 50px -12px rgba(0,0,0,0.25);",
    "bg-gradient-to-r": "background-image:linear-gradient(to right, var(--tw-gradient-stops));",
    "origin-right": "transform-origin:right;",
    "rotate-90": "--tw-rotate:90deg;transform:translate(var(--tw-translate-x,0),var(--tw-translate-y,0)) rotate(var(--tw-rotate,0)) scaleX(var(--tw-scale-x,1)) scaleY(var(--tw-scale-y,1));",
    grayscale: "--tw-grayscale:grayscale(100%);filter:var(--tw-grayscale,) var(--tw-brightness,);",
    "grayscale-0": "--tw-grayscale:grayscale(0);filter:var(--tw-grayscale,) var(--tw-brightness,);",
    "transition-all": "transition-property:all;transition-timing-function:cubic-bezier(0.4,0,0.2,1);transition-duration:150ms;",
    "transition-colors": "transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(0.4,0,0.2,1);transition-duration:150ms;",
    "transition-opacity": "transition-property:opacity;transition-timing-function:cubic-bezier(0.4,0,0.2,1);transition-duration:150ms;",
    "transition-transform": "transition-property:transform;transition-timing-function:cubic-bezier(0.4,0,0.2,1);transition-duration:150ms;",
    "content-['']": "content:'';",
    "ring-0": "box-shadow:0 0 0 0px transparent;",
    "ring-2": "--tw-ring-width:2px;box-shadow:0 0 0 var(--tw-ring-offset-width,0px) var(--tw-ring-offset-color,#fff),0 0 0 calc(2px + var(--tw-ring-offset-width,0px)) var(--tw-ring-color,rgba(59,130,246,0.5));",
    "ring-4": "--tw-ring-width:4px;box-shadow:0 0 0 var(--tw-ring-offset-width,0px) var(--tw-ring-offset-color,#fff),0 0 0 calc(4px + var(--tw-ring-offset-width,0px)) var(--tw-ring-color,rgba(59,130,246,0.5));",
    "ring-8": "--tw-ring-width:8px;box-shadow:0 0 0 var(--tw-ring-offset-width,0px) var(--tw-ring-offset-color,#fff),0 0 0 calc(8px + var(--tw-ring-offset-width,0px)) var(--tw-ring-color,rgba(59,130,246,0.5));",
    "ring-offset-2": "--tw-ring-offset-width:2px;",
  };
  if (!neg && simpleMap[base]) return simpleMap[base];

  // Inset / top / right / bottom / left
  for (const [prefix, prop] of [
    ["inset-", "inset"],
    ["top-", "top"],
    ["right-", "right"],
    ["bottom-", "bottom"],
    ["left-", "left"],
  ]) {
    if (token.startsWith(prefix)) {
      const v = resolveSpace(token.slice(prefix.length));
      if (v) return `${prop}:${sign(v)};`;
    }
  }

  // Padding & Margin
  const boxDirs = [
    ["p-", ["padding"]],
    ["px-", ["padding-left", "padding-right"]],
    ["py-", ["padding-top", "padding-bottom"]],
    ["pt-", ["padding-top"]],
    ["pr-", ["padding-right"]],
    ["pb-", ["padding-bottom"]],
    ["pl-", ["padding-left"]],
    ["m-", ["margin"]],
    ["mx-", ["margin-left", "margin-right"]],
    ["my-", ["margin-top", "margin-bottom"]],
    ["mt-", ["margin-top"]],
    ["mr-", ["margin-right"]],
    ["mb-", ["margin-bottom"]],
    ["ml-", ["margin-left"]],
  ];
  for (const [prefix, props] of boxDirs) {
    if (token.startsWith(prefix)) {
      const v = resolveSpace(token.slice(prefix.length));
      if (v) return props.map((p) => `${p}:${sign(v)};`).join("");
    }
  }

  // Width / Height / Min / Max
  if ( !neg && token.startsWith("w-")) {
    const v = resolveSpace(token.slice(2));
    if (v) return `width:${v};`;
  }
  if (!neg && token.startsWith("h-")) {
    const v = resolveSpace(token.slice(2));
    if (v) return `height:${v};`;
  }
  if (!neg && token.startsWith("min-w-")) {
    const v = resolveSpace(token.slice(6));
    if (v) return `min-width:${v};`;
  }
  if (!neg && token.startsWith("min-h-")) {
    const v = resolveSpace(token.slice(6));
    if (v) return `min-height:${v};`;
  }
  if (!neg && token.startsWith("max-h-")) {
    const v = resolveSpace(token.slice(6));
    if (v) return `max-height:${v};`;
  }
  if (!neg && token.startsWith("max-w-")) {
    const key = token.slice(6);
    const v = MAX_WIDTH[key] || resolveSpace(key);
    if (v) return `max-width:${v};`;
  }

  // Grid & Gap & Order & Z-index
  let m;
  if ((m = base.match(/^grid-cols-(\d+)$/))) return `grid-template-columns:repeat(${m[1]},minmax(0,1fr));`;
  if ((m = base.match(/^col-span-(\d+)$/))) return `grid-column:span ${m[1]} / span ${m[1]};`;
  if ((m = base.match(/^col-start-(\d+)$/))) return `grid-column-start:${m[1]};`;
  if ((m = base.match(/^order-(\d+)$/))) return `order:${m[1]};`;
  if ((m = base.match(/^z-(\d+)$/))) return `z-index:${m[1]};`;
  if (base.startsWith("gap-x-")) {
    const v = resolveSpace(base.slice(6));
    if (v) return `column-gap:${v};`;
  }
  if (base.startsWith("gap-y-")) {
    const v = resolveSpace(base.slice(6));
    if (v) return `row-gap:${v};`;
  }
  if (base.startsWith("gap-")) {
    const v = resolveSpace(base.slice(4));
    if (v) return `gap:${v};`;
  }

  // Typography
  if (base.startsWith("font-")) {
    const f = FONT_FAMILIES[base.slice(5)];
    if (f) return `font-family:${f};`;
  }
  if ((m = base.match(/^leading-\[([^\]]+)\]$/))) return `line-height:${m[1]};`;
  if ((m = base.match(/^tracking-\[([^\]]+)\]$/))) return `letter-spacing:${m[1]};`;

  if (base.startsWith("text-")) {
    const key = base.slice(5);
    if (CUSTOM_TEXT_SIZES[key]) {
      const t = CUSTOM_TEXT_SIZES[key];
      return `font-size:${t.size};line-height:${t.lh};${t.ls ? `letter-spacing:${t.ls};` : ""}${t.fw ? `font-weight:${t.fw};` : ""}`;
    }
    if (key.startsWith("[") && key.endsWith("]")) {
      const inner = key.slice(1, -1);
      if (/^\d+(\.\d+)?(px|rem|em|vw)$/.test(inner)) return `font-size:${inner};`;
      return `color:${inner};`;
    }
    const c = resolveColor(key);
    if (c) return `color:${c};`;
  }

  // Background & Gradients
  if (base.startsWith("bg-opacity-")) {
    const pct = Number(base.slice(11)) / 100;
    return `--tw-bg-opacity:${pct};`;
  }
  if (base.startsWith("bg-")) {
    const key = base.slice(3);
    const hasAlpha = key.includes("/") || key.startsWith("[");
    const c = resolveColor(key, hasAlpha ? null : "--tw-bg-opacity");
    if (c) return `--tw-bg-opacity:1;background-color:${c};`;
  }
  if (base.startsWith("from-")) {
    const c = resolveColor(base.slice(5));
    if (c) return `--tw-gradient-from:${c};--tw-gradient-to:rgba(255,255,255,0);--tw-gradient-stops:var(--tw-gradient-from),var(--tw-gradient-to);`;
  }
  if (base.startsWith("via-")) {
    const c = resolveColor(base.slice(4));
    if (c) return `--tw-gradient-stops:var(--tw-gradient-from),${c},var(--tw-gradient-to,rgba(255,255,255,0));`;
  }
  if (base.startsWith("to-")) {
    const c = resolveColor(base.slice(3));
    if (c) return `--tw-gradient-to:${c};`;
  }

  // Borders & Rings
  if (base === "border") return "border-width:1px;";
  if ((m = base.match(/^border-\[([^\]]+)\]$/))) return `border-width:${m[1]};`;
  if ((m = base.match(/^border-([trbl])-?(\d+)?$/))) {
    const side = { t: "top", r: "right", b: "bottom", l: "left" }[m[1]];
    const w = m[2] !== undefined ? `${m[2]}px` : "1px";
    return `border-${side}-width:${w};`;
  }
  if (base.startsWith("border-opacity-")) {
    const pct = Number(base.slice(15)) / 100;
    return `--tw-border-opacity:${pct};`;
  }
  if (base.startsWith("border-")) {
    const key = base.slice(7);
    const hasAlpha = key.includes("/") || key.startsWith("[");
    const c = resolveColor(key, hasAlpha ? null : "--tw-border-opacity");
    if (c) return `--tw-border-opacity:1;border-color:${c};`;
  }
  if (base.startsWith("ring-")) {
    const c = resolveColor(base.slice(5));
    if (c) return `--tw-ring-color:${c};`;
  }

  // Shadows, Opacity, Filters, Transforms, Durations
  if ((m = base.match(/^shadow-\[([^\]]+)\]$/))) {
    return `box-shadow:${m[1].replace(/_/g, " ")};`;
  }
  if ((m = base.match(/^opacity-(\d+)$/))) {
    return `opacity:${Number(m[1]) / 100};`;
  }
  if ((m = base.match(/^grayscale-\[([^\]]+)\]$/))) {
    return `--tw-grayscale:grayscale(${m[1]});filter:var(--tw-grayscale,) var(--tw-brightness,);`;
  }
  if ((m = base.match(/^brightness-\[([^\]]+)\]$/))) {
    return `--tw-brightness:brightness(${m[1]});filter:var(--tw-grayscale,) var(--tw-brightness,);`;
  }
  if ((m = base.match(/^duration-(\d+)$/))) {
    return `transition-duration:${m[1]}ms;`;
  }
  if ((m = base.match(/^scale-(\d+)$/))) {
    const s = Number(m[1]) / 100;
    return `--tw-scale-x:${s};--tw-scale-y:${s};transform:translate(var(--tw-translate-x,0),var(--tw-translate-y,0)) rotate(var(--tw-rotate,0)) scaleX(var(--tw-scale-x,1)) scaleY(var(--tw-scale-y,1));`;
  }
  if (token.startsWith("translate-x-")) {
    const v = resolveSpace(token.slice(12));
    if (v) return `--tw-translate-x:${sign(v)};transform:translate(var(--tw-translate-x,0),var(--tw-translate-y,0)) rotate(var(--tw-rotate,0)) scaleX(var(--tw-scale-x,1)) scaleY(var(--tw-scale-y,1));`;
  }
  if (token.startsWith("translate-y-")) {
    const v = resolveSpace(token.slice(12));
    if (v) return `--tw-translate-y:${sign(v)};transform:translate(var(--tw-translate-x,0),var(--tw-translate-y,0)) rotate(var(--tw-rotate,0)) scaleX(var(--tw-scale-x,1)) scaleY(var(--tw-scale-y,1));`;
  }

  return null;
}

function splitVariants(cls) {
  // Don't split colons inside [...]
  const parts = [];
  let buf = "";
  let depth = 0;
  for (const ch of cls) {
    if (ch === "[") depth++;
    if (ch === "]") depth--;
    if (ch === ":" && depth === 0) {
      parts.push(buf);
      buf = "";
    } else {
      buf += ch;
    }
  }
  parts.push(buf);
  return { variants: parts.slice(0, -1), base: parts[parts.length - 1] };
}

function compileSingleClass(cls) {
  const { variants, base } = splitVariants(cls);
  let selector = `.${escapeCssSelector(cls)}`;
  let media = null;

  // Child combinator utilities: space-y-*, space-x-*, divide-y, divide-*
  let childCombinator = false;
  let decls = null;

  if (base.startsWith("space-y-")) {
    const v = resolveSpace(base.slice(8));
    if (v) {
      childCombinator = true;
      decls = `margin-top:${v};`;
    }
  } else if (base.startsWith("space-x-")) {
    const v = resolveSpace(base.slice(8));
    if (v) {
      childCombinator = true;
      decls = `margin-left:${v};`;
    }
  } else if (base === "divide-y") {
    childCombinator = true;
    decls = "border-top-width:1px;border-bottom-width:0px;";
  } else if (base.startsWith("divide-")) {
    const c = resolveColor(base.slice(7));
    if (c) {
      childCombinator = true;
      decls = `border-color:${c};`;
    }
  } else {
    decls = compileBaseUtility(base);
  }

  if (!decls) return null;

  for (const v of variants) {
    if (BREAKPOINTS[v]) {
      media = `(min-width: ${BREAKPOINTS[v]})`;
    } else if (v === "hover") {
      selector = `${selector}:hover`;
    } else if (v === "focus") {
      selector = `${selector}:focus`;
    } else if (v === "group-hover") {
      selector = `.group:hover ${selector}`;
    } else if (v === "before") {
      selector = `${selector}::before`;
    } else if (v === "placeholder") {
      selector = `${selector}::placeholder`;
    } else if (v === "selection") {
      selector = `${selector}::selection, ${selector} *::selection`;
    } else {
      return null;
    }
  }

  if (childCombinator) {
    selector = `${selector} > :not([hidden]) ~ :not([hidden])`;
  }

  const rule = `${selector}{${decls}}`;
  return { media, rule };
}

const KNOWN_NON_TW_CLASSES = new Set([
  "group",
  "light",
  "smooth-scroll",
  "tactile-shadow",
  "product-card-shadow",
  "project-image",
  "hero-gradient",
  "form-underline",
  "text-outline-stroke",
  "material-symbols-outlined",
]);

const PREFLIGHT_CSS = `/* RayFancy Precompiled Tailwind v3 Base + Forms Reset */
*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#c7c7be;}
html{line-height:1.5;-webkit-text-size-adjust:100%;tab-size:4;font-family:"Open Sans",ui-sans-serif,system-ui,sans-serif;scroll-behavior:smooth;}
body{margin:0;line-height:inherit;}
hr{height:0;color:inherit;border-top-width:1px;}
h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit;}
a{color:inherit;text-decoration:inherit;}
b,strong{font-weight:bolder;}
small{font-size:80%;}
table{text-indent:0;border-color:inherit;border-collapse:collapse;}
button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0;}
button,select{text-transform:none;}
button,[type='button'],[type='reset'],[type='submit']{-webkit-appearance:button;background-color:transparent;background-image:none;}
summary{display:list-item;}
blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0;}
fieldset{margin:0;padding:0;}
legend{padding:0;}
ol,ul,menu{list-style:none;margin:0;padding:0;}
textarea{resize:vertical;}
input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af;}
img,svg,video,canvas{display:block;vertical-align:middle;}
img,video{max-width:100%;height:auto;}
[hidden]{display:none;}
`;

export function compileStaticTailwindForSite(builtPagesMap) {
  const allClasses = new Set();
  const customStyleDefined = new Set(KNOWN_NON_TW_CLASSES);

  for (const [, html] of builtPagesMap) {
    // Record custom classes defined inside <style> blocks
    for (const styleMatch of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
      for (const sel of styleMatch[1].matchAll(/\.([a-zA-Z0-9_-]+)/g)) {
        customStyleDefined.add(sel[1]);
      }
    }
    // Collect classes in class="..."
    for (const m of html.matchAll(/\bclass="([^"]*)"/gi)) {
      for (const c of m[1].split(/\s+/)) {
        if (c) allClasses.add(c);
      }
    }
    // Collect classes referenced dynamically in inline scripts (className / classList)
    for (const scriptMatch of html.matchAll(/<script(?![^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)) {
      const code = scriptMatch[1];
      for (const m of code.matchAll(/classList\.(?:add|remove|replace|toggle)\(([^)]+)\)/g)) {
        for (const s of m[1].matchAll(/['"]([^'"]+)['"]/g)) {
          if (s[1]) allClasses.add(s[1]);
        }
      }
      for (const m of code.matchAll(/\.className\s*=\s*([^;\n]+)/g)) {
        for (const s of m[1].matchAll(/['"]([^'"]+)['"]/g)) {
          for (const c of s[1].split(/\s+/)) {
            if (c) allClasses.add(c);
          }
        }
      }
    }
  }

  const baseRules = [];
  const mediaBuckets = { sm: [], md: [], lg: [], xl: [] };
  const unknown = [];

  // Sort so base utilities appear before hover/focus state rules
  const sorted = [...allClasses].sort((a, b) => {
    const aHasState = a.includes("hover:") || a.includes("focus:");
    const bHasState = b.includes("hover:") || b.includes("focus:");
    if (aHasState !== bHasState) return aHasState ? 1 : -1;
    return a.localeCompare(b);
  });

  for (const cls of sorted) {
    if (cls.startsWith("rayfancy-") || customStyleDefined.has(cls)) {
      const compiledMaybe = compileSingleClass(cls);
      if (compiledMaybe) {
        if (!compiledMaybe.media) baseRules.push(compiledMaybe.rule);
      }
      continue;
    }
    const compiled = compileSingleClass(cls);
    if (!compiled) {
      unknown.push(cls);
      continue;
    }
    if (!compiled.media) {
      baseRules.push(compiled.rule);
    } else {
      const bpKey = Object.keys(BREAKPOINTS).find((k) => `(min-width: ${BREAKPOINTS[k]})` === compiled.media);
      mediaBuckets[bpKey].push(compiled.rule);
    }
  }

  if (unknown.length > 0) {
    throw new Error(`Tailwind static compiler found unrecognized utility classes: ${unknown.join(", ")}`);
  }

  const mediaCss = Object.entries(BREAKPOINTS)
    .filter(([k]) => mediaBuckets[k].length > 0)
    .map(([k, minW]) => `@media (min-width: ${minW}){\n${mediaBuckets[k].join("\n")}\n}`)
    .join("\n");

  return `${PREFLIGHT_CSS}\n${baseRules.join("\n")}\n${mediaCss}\n`;
}

export function stripTailwindCdnAndLinkCompiledCss(html) {
  return html
    .replace(/<link\s+rel="preconnect"\s+href="https:\/\/cdn\.tailwindcss\.com"[^>]*>\s*/gi, "")
    .replace(/<script\s+src="https:\/\/cdn\.tailwindcss\.com[^"]*"[^>]*><\/script>\s*/gi, '<link rel="stylesheet" href="/assets/site-tailwind.css">\n')
    .replace(/<script(?:\s+id="tailwind-config")?>\s*(?:window\.tailwind[\s\S]*?|tailwind\.config\s*=[\s\S]*?)<\/script>\s*/gi, "");
}
