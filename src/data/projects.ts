export type ProjectRole = "feature" | "support" | "more";

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  poster: string;
  video?: string;
  aspect: "9:16";
  featured: boolean;
  /** Homepage Featured Projects role — mirrors Shinta 1+4+more. */
  role: ProjectRole;
  /** Prefer muted preview when near viewport / on hover. */
  previewEager: boolean;
};

/**
 * Eight vertical 9:16 films from `public/assets/reels/`.
 *
 * Homepage composition (Shinta Featured Projects hierarchy):
 * - 1 dominant feature card
 * - 4 supporting cards in a 2×2 grid
 * - remaining 3 revealed via “See More Works”
 */
export const projects: Project[] = [
  {
    slug: "superyou",
    title: "Superyou",
    client: "Superyou",
    category: "D2C / Content",
    poster: "/assets/portfolio/posters/superyou-hq.webp",
    video: "/assets/reels/superyou.mp4",
    aspect: "9:16",
    featured: true,
    role: "feature",
    previewEager: true,
  },
  {
    slug: "go-zero",
    title: "GoZero",
    client: "GoZero",
    category: "Lifestyle / Brand",
    poster: "/assets/portfolio/posters/go-zero.webp",
    video: "/assets/reels/go-zero.mp4",
    aspect: "9:16",
    featured: true,
    role: "support",
    previewEager: true,
  },
  {
    slug: "two-brothers",
    title: "Two Brothers",
    client: "Two Brothers",
    category: "Food / D2C",
    poster: "/assets/portfolio/posters/two-brothers.webp",
    video: "/assets/reels/two-brothers.mp4",
    aspect: "9:16",
    featured: true,
    role: "support",
    previewEager: true,
  },
  {
    slug: "boldfit",
    title: "Boldfit",
    client: "Boldfit",
    category: "Fitness / D2C",
    poster: "/assets/portfolio/posters/boldfit.webp",
    video: "/assets/reels/boldfit.mp4",
    aspect: "9:16",
    featured: true,
    role: "support",
    previewEager: false,
  },
  {
    slug: "chebel",
    title: "Chebel",
    client: "Chebel",
    category: "Fashion / Content",
    poster: "/assets/portfolio/posters/chebel.webp",
    video: "/assets/reels/chebel.mp4",
    aspect: "9:16",
    featured: true,
    role: "support",
    previewEager: false,
  },
  {
    slug: "gudgum",
    title: "Gudgum",
    client: "Gudgum",
    category: "Consumer / Content",
    poster: "/assets/portfolio/posters/gudgum.webp",
    video: "/assets/reels/gudgum.mp4",
    aspect: "9:16",
    featured: true,
    role: "more",
    previewEager: true,
  },
  {
    slug: "70-30",
    title: "70-30",
    client: "70-30",
    category: "Campaign / Content",
    poster: "/assets/portfolio/posters/70-30.webp",
    video: "/assets/reels/70-30.mp4",
    aspect: "9:16",
    featured: false,
    role: "more",
    previewEager: false,
  },
  {
    slug: "not-funny",
    title: "Not Funny",
    client: "Not Funny",
    category: "Entertainment / Content",
    poster: "/assets/portfolio/posters/not-funny.webp",
    video: "/assets/reels/not-funny.mp4",
    aspect: "9:16",
    featured: false,
    role: "more",
    previewEager: false,
  },
];

export const workCopy = {
  index: "03",
  eyebrow: "Selected Work",
  headline: [
    { text: "Work We're", accent: false },
    { text: "Proud Of.", accent: true },
  ],
  lead: "Films crafted for the feed — clear brand, sharp hooks, and motion that earns the next second.",
  moreLabel: "See More Works",
  moreCollapse: "Show Less",
} as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeatureProject(): Project {
  return projects.find((project) => project.role === "feature") ?? projects[0];
}

export function getSupportProjects(): Project[] {
  return projects.filter((project) => project.role === "support");
}

export function getMoreProjects(): Project[] {
  return projects.filter((project) => project.role === "more");
}

/** @deprecated Prefer role helpers — kept for foundation/board consumers. */
export function getHomepageProjects(): Project[] {
  return [getFeatureProject(), ...getSupportProjects()];
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}
