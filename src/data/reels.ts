export interface Reel {
  id: string;
  src: string;
  client: string;
  category: string;
  projectSlug?: string;
  featured: boolean;
  layout: "large" | "medium" | "small";
  /** Optional poster at /reels/posters/{id}.webp — generate with ffmpeg when available */
  poster?: string;
}

/**
 * Optional CDN origin (no trailing slash), e.g. https://media.pebblemedia.in
 * Set NEXT_PUBLIC_REELS_BASE in .env.local / Vercel env when hosting off-site.
 */
const REELS_BASE = (process.env.NEXT_PUBLIC_REELS_BASE ?? "").replace(/\/$/, "");

function reelSrc(file: string) {
  return REELS_BASE ? `${REELS_BASE}/${file.replace(/^\//, "")}` : file;
}

export const reels: Reel[] = [
  {
    id: "superyou",
    src: reelSrc("/reels/superyou.mp4"),
    client: "Superyou",
    category: "D2C / CONTENT",
    projectSlug: "superyou",
    featured: true,
    layout: "large",
    poster: "/reels/posters/superyou.webp",
  },
  {
    id: "go-zero",
    src: reelSrc("/reels/go-zero.mp4"),
    client: "GoZero",
    category: "LIFESTYLE / BRAND",
    projectSlug: "gozero",
    featured: true,
    layout: "medium",
    poster: "/reels/posters/go-zero.webp",
  },
  {
    id: "boldfit",
    src: reelSrc("/reels/boldfit.mp4"),
    client: "Boldfit",
    category: "FITNESS / D2C",
    featured: true,
    layout: "small",
    poster: "/reels/posters/boldfit.webp",
  },
  {
    id: "two-brothers",
    src: reelSrc("/reels/two-brothers.mp4"),
    client: "Two Brothers",
    category: "FOOD / D2C",
    featured: true,
    layout: "medium",
    poster: "/reels/posters/two-brothers.webp",
  },
  {
    id: "gudgum",
    src: reelSrc("/reels/gudgum.mp4"),
    client: "Gudgum",
    category: "CONSUMER / CONTENT",
    featured: true,
    layout: "small",
    poster: "/reels/posters/gudgum.webp",
  },
  {
    id: "chebel",
    src: reelSrc("/reels/chebel.mp4"),
    client: "Chebel",
    category: "FASHION / CONTENT",
    featured: true,
    layout: "large",
    poster: "/reels/posters/chebel.webp",
  },
  {
    id: "70-30",
    src: reelSrc("/reels/70-30.mp4"),
    client: "70-30",
    category: "CAMPAIGN / CONTENT",
    featured: false,
    layout: "medium",
    poster: "/reels/posters/70-30.webp",
  },
  {
    id: "not-funny",
    src: reelSrc("/reels/not-funny.mp4"),
    client: "Not Funny",
    category: "ENTERTAINMENT / CONTENT",
    featured: false,
    layout: "small",
    poster: "/reels/posters/not-funny.webp",
  },
];

/** Homepage editorial order */
export const homepageReelIds = [
  "superyou",
  "go-zero",
  "boldfit",
  "two-brothers",
  "gudgum",
  "chebel",
];

export function getHomepageReels(): Reel[] {
  return homepageReelIds
    .map((id) => reels.find((r) => r.id === id))
    .filter((r): r is Reel => Boolean(r));
}

export function getFeaturedReels(): Reel[] {
  return getHomepageReels();
}

export function getReelById(id: string): Reel | undefined {
  return reels.find((r) => r.id === id);
}
