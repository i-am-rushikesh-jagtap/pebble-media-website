export type Brand = {
  name: string;
  slug: string;
  logo?: string;
};

/**
 * Confirmed client names from existing Pebble work (foundation reference
 * board). Names without supplied artwork are listed here only; they are not
 * rendered in the Brands section because no local logo exists for them.
 * Do not invent partnerships or substitute generic lockups.
 */
export const brands: Brand[] = [
  { name: "Superyou", slug: "superyou" },
  { name: "GoZero", slug: "gozero" },
  { name: "Boldfit", slug: "boldfit" },
  { name: "Two Brothers", slug: "two-brothers" },
  { name: "Gudgum", slug: "gudgum" },
  { name: "Chebel", slug: "chebel" },
  { name: "70-30", slug: "70-30" },
  { name: "Not Funny", slug: "not-funny" },
];

/* ------------------------------------------------------------------ */
/* Phase 7 — Brands section                                            */
/* ------------------------------------------------------------------ */

export const brandsCopy = {
  index: "04",
  eyebrow: "Brands",
  headline: [
    { text: "Good company.", accent: false },
    { text: "Great work.", accent: true },
  ],
  lead: "Proud to have worked alongside ambitious brands across industries.",
  note: "Your brand next?",
} as const;

/**
 * - `surface: "open"`  → logo sits directly on the cream page (transparent
 *   artwork, or artwork that carries its own opaque background such as a
 *   white, red, yellow or black tile, which is preserved as supplied).
 * - `surface: "dark"`  → artwork is white/light on a transparent background
 *   and would be invisible on cream, so it is placed on a Pebble ink plate.
 *   No filter or inversion is applied; original pixels are untouched.
 *
 * `width`/`height` are the file's intrinsic pixel size.
 * `fill` is the share of the file width occupied by visible artwork
 * (measured from the alpha channel); some files carry wide transparent
 * margins.
 * `visual` is the desired width in CSS px of the *visible* artwork on large
 * screens. The rendered width is `visual / fill`, so optically similar
 * logos get comparable presence regardless of padding in the source file.
 * No logo is rendered wider than its intrinsic width (no up-scaling).
 */
export type BrandLogo = {
  id: string;
  name: string;
  file: string;
  width: number;
  height: number;
  surface: "open" | "dark";
  fill: number;
  /** Share of the file height that is transparent margin (top + bottom). */
  trimY?: number;
  visual: number;
  quality?: 75 | 90;
};

const dir = "/assets/brand-logos";

/** Order is deliberate: it balances weight and spreads dark plates across
 *  the 2, 3 and 4 column layouts. */
const brandLogoSource: BrandLogo[] = [
  { id: "superyou", name: "Superyou", file: "superyou.png", width: 640, height: 267, surface: "open", fill: 1, visual: 128 },
  { id: "kolte-patil", name: "Kolte Patil", file: "24k.png", width: 1667, height: 971, surface: "open", fill: 0.55, trimY: 0.11, visual: 74 },
  { id: "zerodha", name: "Zerodha", file: "zerodha.png", width: 640, height: 84, surface: "open", fill: 0.98, visual: 164 },
  { id: "bumble", name: "Bumble", file: "bumble.png", width: 3000, height: 1756, surface: "open", fill: 0.816, trimY: 0.774, visual: 148 },
  { id: "goat-life", name: "GOAT Life", file: "brand-03.png", width: 240, height: 98, surface: "dark", fill: 0.98, visual: 112 },
  { id: "rapido", name: "Rapido", file: "rapido.png", width: 842, height: 595, surface: "open", fill: 0.82, trimY: 0.38, visual: 98 },
  { id: "vilas-javdekar", name: "Vilas Javdekar Developers", file: "vilas-javdekar.png", width: 640, height: 222, surface: "open", fill: 1, visual: 150 },
  { id: "chitale-bandhu", name: "Chitale Bandhu", file: "chitale-bandhu.png", width: 1200, height: 628, surface: "open", fill: 1, visual: 116 },
  { id: "not-funny", name: "Not Funny", file: "brand-01.png", width: 642, height: 108, surface: "open", fill: 1, visual: 140 },
  { id: "skyi", name: "Skyi", file: "skyi.png", width: 640, height: 296, surface: "dark", fill: 1, visual: 92 },
  { id: "gozero", name: "GoZero", file: "brand-04.png", width: 6945, height: 6945, surface: "open", fill: 0.91, trimY: 0.11, visual: 58 },
  { id: "lotto", name: "Lotto", file: "lotto.png", width: 640, height: 107, surface: "open", fill: 1, visual: 140 },
  { id: "two-brothers", name: "Two Brothers Organic Farms", file: "brand-02.png", width: 230, height: 106, surface: "open", fill: 0.97, visual: 128 },
  { id: "fig-living", name: "Fig Living", file: "brand-05.png", width: 330, height: 186, surface: "open", fill: 0.62, trimY: 0.25, visual: 88 },
  { id: "scapia", name: "Scapia", file: "scapia.png", width: 640, height: 199, surface: "dark", fill: 1, visual: 120 },
  { id: "jd-nova-corp", name: "JD Nova Corp", file: "brand-07.png", width: 1000, height: 571, surface: "open", fill: 1, visual: 96 },
  { id: "gudgum", name: "GudGum", file: "carosel6-yNgoULmQ.jpg", width: 180, height: 156, surface: "open", fill: 1, visual: 68, quality: 90 },
  { id: "panchshil", name: "Panchshil", file: "panchshil.png", width: 98, height: 98, surface: "open", fill: 1, visual: 64 },
];

export const brandLogos: BrandLogo[] = brandLogoSource.map((logo) => ({
  ...logo,
  file: `${dir}/${logo.file}`,
}));
