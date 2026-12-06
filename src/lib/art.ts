// Product artwork drawn as SVG: perfume bottles, body mists, candles and gift
// boxes, in the Blush & Bloom palette. Every product can later be given a real
// photo instead — see `image` in src/data/products.ts.

export type Tint = { glass: [string, string, string]; liquid: string; cap: "gold" | "plum" | "rose" | "pearl" };

const caps: Record<Tint["cap"], string[]> = {
  gold: ["#8a5a2e", "#e9c48c", "#b98445", "#f1d6a4", "#7d4f27"],
  plum: ["#2c1219", "#6b3a48", "#3d1b25", "#7d4a58", "#24100f"],
  rose: ["#a85566", "#f1c3c9", "#c66f7d", "#f6d7db", "#93485a"],
  pearl: ["#cdbfb8", "#fffaf6", "#e6dad3", "#ffffff", "#c2b3ab"],
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const uri = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

const defs = (t: Tint) => `
  <defs>
    <linearGradient id="g" x1="0" x2="1">
      <stop offset="0" stop-color="${t.glass[0]}"/><stop offset="0.22" stop-color="${t.glass[1]}"/>
      <stop offset="0.6" stop-color="${t.glass[0]}"/><stop offset="1" stop-color="${t.glass[2]}"/>
    </linearGradient>
    <linearGradient id="j" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${t.liquid}" stop-opacity="0.3"/><stop offset="1" stop-color="${t.liquid}" stop-opacity="0.85"/>
    </linearGradient>
    <linearGradient id="c" x1="0" x2="1">
      ${caps[t.cap].map((col, i, a) => `<stop offset="${i / (a.length - 1)}" stop-color="${col}"/>`).join("")}
    </linearGradient>
    <linearGradient id="s" x1="0" x2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="sh" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#4a2632" stop-opacity="0.28"/><stop offset="1" stop-color="#4a2632" stop-opacity="0"/>
    </radialGradient>
  </defs>`;

const bloomMark = (x: number, y: number, s = 1, c = "#7a2f45") => `
  <g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="${1.6 / s}" stroke-linecap="round">
    <circle cx="0" cy="0" r="3.2"/>
    ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-9" rx="5.4" ry="8.4" transform="rotate(${a})"/>`).join("")}
  </g>`;

function label(cx: number, y: number, w: number, name: string, sub: string) {
  const n = esc(name.toUpperCase());
  const fs = Math.min(46, Math.floor((w - 40) / (n.length * 0.78)));
  return `
  <rect x="${cx - w / 2}" y="${y}" width="${w}" height="200" rx="4" fill="#fdf6f3" opacity="0.95"/>
  <rect x="${cx - w / 2 + 10}" y="${y + 10}" width="${w - 20}" height="180" rx="2" fill="none" stroke="#c66f7d" stroke-width="1.4"/>
  ${bloomMark(cx, y + 42, 1.15)}
  <text x="${cx}" y="${y + 92}" text-anchor="middle" font-family="Jost, Arial, sans-serif" font-size="13" letter-spacing="5" fill="#7a2f45">BLUSH &amp; BLOOM</text>
  <text x="${cx}" y="${y + 100 + fs}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="${fs}" letter-spacing="${Math.round(fs * 0.08)}" fill="#4a2632">${n}</text>
  <text x="${cx}" y="${y + 176}" text-anchor="middle" font-family="Jost, Arial, sans-serif" font-size="11" letter-spacing="4" fill="#9a5a6a">${esc(sub)}</text>`;
}

/** Eau de parfum bottle. viewBox 600 × 800. */
export function bottle(name: string, t: Tint, shape: "arch" | "round" | "square" = "arch") {
  const b =
    shape === "round"
      ? { x: 130, y: 300, w: 340, h: 420, r: 170 }
      : shape === "square"
        ? { x: 140, y: 270, w: 320, h: 450, r: 28 }
        : { x: 150, y: 250, w: 300, h: 470, r: 70 };
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">${defs(t)}
  <ellipse cx="300" cy="${b.y + b.h + 12}" rx="${b.w * 0.6}" ry="20" fill="url(#sh)"/>
  <rect x="${300 - 62}" y="${b.y - 170}" width="124" height="130" rx="10" fill="url(#c)"/>
  <rect x="${300 - 62}" y="${b.y - 150}" width="124" height="3" fill="#fff" opacity="0.3"/>
  <rect x="262" y="${b.y - 44}" width="76" height="50" rx="5" fill="url(#c)"/>
  <clipPath id="b"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${b.r}"/></clipPath>
  <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${b.r}" fill="url(#g)"/>
  <rect x="${b.x}" y="${b.y + b.h * 0.18}" width="${b.w}" height="${b.h}" fill="url(#j)" clip-path="url(#b)"/>
  <rect x="${b.x + b.w * 0.1}" y="${b.y + 24}" width="24" height="${b.h - 60}" rx="12" fill="url(#s)" clip-path="url(#b)"/>
  <rect x="${b.x + b.w * 0.86}" y="${b.y + 40}" width="8" height="${b.h - 100}" rx="4" fill="#fff" opacity="0.28" clip-path="url(#b)"/>
  ${label(300, b.y + b.h * 0.34, Math.min(b.w - 60, 230), name, "EAU DE PARFUM")}
</svg>`);
}

/** Tall body-mist spray bottle. */
export function mist(name: string, t: Tint) {
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">${defs(t)}
  <ellipse cx="300" cy="752" rx="140" ry="18" fill="url(#sh)"/>
  <rect x="246" y="70" width="108" height="150" rx="14" fill="url(#c)" opacity="0.92"/>
  <rect x="270" y="210" width="60" height="40" rx="4" fill="url(#c)"/>
  <clipPath id="b"><rect x="200" y="240" width="200" height="500" rx="40"/></clipPath>
  <rect x="200" y="240" width="200" height="500" rx="40" fill="url(#g)"/>
  <rect x="200" y="330" width="200" height="420" fill="url(#j)" clip-path="url(#b)"/>
  <rect x="222" y="262" width="18" height="440" rx="9" fill="url(#s)"/>
  ${label(300, 400, 170, name, "BODY MIST")}
</svg>`);
}

/** Glass candle jar with wooden lid. */
export function candle(name: string, t: Tint) {
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">${defs(t)}
  <ellipse cx="300" cy="700" rx="210" ry="22" fill="url(#sh)"/>
  <rect x="120" y="250" width="360" height="62" rx="12" fill="url(#c)"/>
  <rect x="135" y="306" width="330" height="390" rx="34" fill="url(#g)"/>
  <rect x="135" y="380" width="330" height="316" rx="30" fill="url(#j)"/>
  <rect x="160" y="330" width="20" height="330" rx="10" fill="url(#s)"/>
  ${label(300, 420, 230, name, "SCENTED CANDLE")}
</svg>`);
}

/** Gift box with ribbon and miniature vials. */
export function giftBox(name: string, t: Tint, vials = 5) {
  const step = 300 / vials;
  const v = Array.from({ length: vials }, (_, i) => {
    const x = 150 + step * i + step / 2 - 18;
    return `<rect x="${x}" y="182" width="36" height="34" rx="4" fill="url(#c)"/><rect x="${x - 4}" y="214" width="44" height="120" rx="12" fill="url(#g)" stroke="#fff" stroke-opacity="0.5"/>`;
  }).join("");
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">${defs(t)}
  <ellipse cx="300" cy="712" rx="250" ry="24" fill="url(#sh)"/>
  <path d="M110 300 L490 300 L470 700 L130 700 Z" fill="#fdf6f3"/>
  <path d="M110 300 L490 300 L486 360 L114 360 Z" fill="${t.glass[0]}"/>
  ${v}
  <rect x="110" y="330" width="380" height="370" rx="6" fill="${t.glass[0]}"/>
  <rect x="110" y="330" width="380" height="370" rx="6" fill="url(#g)" opacity="0.55"/>
  <rect x="280" y="330" width="40" height="370" fill="url(#c)"/>
  <rect x="110" y="480" width="380" height="36" fill="url(#c)"/>
  <path d="M300 498 C250 440 210 470 236 500 C210 530 250 556 300 498 Z" fill="url(#c)"/>
  <path d="M300 498 C350 440 390 470 364 500 C390 530 350 556 300 498 Z" fill="url(#c)"/>
  <rect x="170" y="560" width="260" height="96" rx="3" fill="#fdf6f3" opacity="0.95"/>
  <text x="300" y="598" text-anchor="middle" font-family="Jost, Arial, sans-serif" font-size="12" letter-spacing="5" fill="#7a2f45">BLUSH &amp; BLOOM</text>
  <text x="300" y="636" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="30" fill="#4a2632">${esc(name)}</text>
</svg>`);
}

/** Hand-drawn style botanicals for decoration (inline SVG markup). */
export const botanicals = {
  peony: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M100 118c-14 0-26-10-26-24 0-12 9-20 18-22-4-10 2-22 14-22 9 0 15 7 15 15 10-3 21 4 21 16 0 7-4 12-9 15 6 4 9 10 7 16-3 9-14 12-22 8-4 6-10 9-18 8"/>
    <path d="M92 72c4 6 12 8 18 4M84 94c8 4 18 4 26-2M100 118c0-12 6-22 16-26"/>
    <path d="M100 118v70M100 150c-20-8-34-4-44 8 14 6 30 4 44-8zM100 168c18-10 34-8 44 2-14 8-30 6-44-2z"/>
  </svg>`,
  sprig: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
    <path d="M40 180C80 140 120 90 160 20"/>
    ${[0, 1, 2, 3, 4].map((i) => {
      const x = 60 + i * 20, y = 158 - i * 30;
      return `<path d="M${x} ${y}c-18-4-30-14-32-28 16 0 28 10 32 28z"/><path d="M${x + 6} ${y - 4}c16-10 30-10 40-2-12 10-26 10-40 2z"/>`;
    }).join("")}
  </svg>`,
  rose: `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M100 60c-22 0-38 16-38 34s16 30 38 30 38-12 38-30-16-34-38-34z"/>
    <path d="M100 74c-10 0-18 8-18 18 0 8 7 14 16 14s16-6 16-14c0-6-4-10-10-10-5 0-8 3-8 7"/>
    <path d="M70 84c8-10 20-14 30-10M130 84c-6-10-16-14-26-12M100 124v66M100 156c-16-10-30-8-38 2 12 8 26 6 38-2z"/>
  </svg>`,
};

export const tilePastels = ["#f5d9d6", "#ebc4c9", "#f7e3d8", "#e8d5de"];
