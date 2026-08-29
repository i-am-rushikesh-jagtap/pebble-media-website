export interface ProjectAsset {
  type: "image" | "video";
  src: string;
  alt: string;
  poster?: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  description: string;
  excerpt: string;
  reel: string;
  coverAlt: string;
  challenge: string;
  insight: string;
  idea: string;
  execution: string;
  impact: string;
  results?: { label: string; value: string }[];
  assets: ProjectAsset[];
  services: string[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "superyou",
    title: "Superyou",
    client: "Superyou",
    category: "Consumer Brand / D2C",
    year: "2024",
    description:
      "Creative growth for a consumer brand building presence across performance and social channels.",
    excerpt:
      "Strategic creative and content systems designed to turn brand attention into sustained growth.",
    reel: "/reels/superyou.m4v",
    coverAlt: "Superyou reel — Pebble Media",
    challenge:
      "Superyou needed creative that could compete for attention in a crowded D2C landscape without losing brand distinctiveness.",
    insight:
      "Growth comes when creative feels native to culture while staying unmistakably on-brand.",
    idea:
      "Build a visual and narrative system that makes the brand feel bold, human, and impossible to scroll past.",
    execution:
      "Developed campaign concepts, performance creatives, and social content designed for testing, iteration, and scale.",
    impact:
      "A cohesive creative ecosystem that positions Superyou as a brand worth stopping for.",
    assets: [
      {
        type: "video",
        src: "/reels/superyou.m4v",
        alt: "Superyou campaign reel",
      },
    ],
    services: ["Creative Strategy", "Performance Creative", "Content & Social"],
    featured: true,
  },
  {
    slug: "gozero",
    title: "GoZero",
    client: "GoZero",
    category: "Consumer Brand / Lifestyle",
    year: "2024",
    description:
      "Brand storytelling and campaign creative for a lifestyle-focused consumer brand.",
    excerpt:
      "Editorial storytelling meets performance-ready creative for a brand built on movement.",
    reel: "/reels/go-zero.m4v",
    coverAlt: "GoZero reel — Pebble Media",
    challenge:
      "GoZero needed to translate brand energy into creative that performs across channels and formats.",
    insight:
      "Lifestyle brands win when they feel lived-in, not manufactured.",
    idea:
      "Create a campaign world that blends editorial aesthetics with conversion-focused messaging.",
    execution:
      "Concept development, visual direction, and multi-format content production across social and paid media.",
    impact:
      "A brand presence that feels premium, culturally relevant, and commercially sharp.",
    assets: [
      {
        type: "video",
        src: "/reels/go-zero.m4v",
        alt: "GoZero campaign reel",
      },
    ],
    services: ["Creative Strategy", "Video & Production", "Content & Social"],
    featured: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
