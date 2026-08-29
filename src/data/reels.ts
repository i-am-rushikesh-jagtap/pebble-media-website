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

export const reels: Reel[] = [
  {
    id: "superyou",
    src: "/reels/superyou.m4v",
    client: "Superyou",
    category: "D2C / CONTENT",
    projectSlug: "superyou",
    featured: true,
    layout: "large",
    poster: "/reels/posters/superyou.webp",
  },
  {
    id: "go-zero",
    src: "/reels/go-zero.m4v",
    client: "GoZero",
    category: "LIFESTYLE / BRAND",
    projectSlug: "gozero",
    featured: true,
    layout: "medium",
    poster: "/reels/posters/go-zero.webp",
  },
  {
    id: "boldfit",
    src: "/reels/boldfit.mov",
    client: "Boldfit",
    category: "FITNESS / D2C",
    featured: true,
    layout: "small",
    poster: "/reels/posters/boldfit.webp",
  },
  {
    id: "two-brothers",
    src: "/reels/two-brothers.mp4",
    client: "Two Brothers",
    category: "FOOD / D2C",
    featured: true,
    layout: "medium",
    poster: "/reels/posters/two-brothers.webp",
  },
  {
    id: "gudgum",
    src: "/reels/gudgum.m4v",
    client: "Gudgum",
    category: "CONSUMER / CONTENT",
    featured: true,
    layout: "small",
    poster: "/reels/posters/gudgum.webp",
  },
  {
    id: "chebel",
    src: "/reels/chebel.mov",
    client: "Chebel",
    category: "FASHION / CONTENT",
    featured: true,
    layout: "large",
    poster: "/reels/posters/chebel.webp",
  },
  {
    id: "70-30",
    src: "/reels/70-30.mov",
    client: "70-30",
    category: "CAMPAIGN / CONTENT",
    featured: false,
    layout: "medium",
    poster: "/reels/posters/70-30.webp",
  },
  {
    id: "not-funny",
    src: "/reels/not-funny.mov",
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
