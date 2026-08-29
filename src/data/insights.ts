export type InsightCategory =
  | "Creative"
  | "Marketing"
  | "Performance"
  | "Culture"
  | "Branding"
  | "Production";

export interface Insight {
  slug: string;
  title: string;
  category: InsightCategory;
  excerpt: string;
  date: string;
  readTime: string;
  cover: string;
  placeholder: boolean;
  content: string[];
}

export const insightCategories: InsightCategory[] = [
  "Creative",
  "Marketing",
  "Performance",
  "Culture",
  "Branding",
  "Production",
];

export const insights: Insight[] = [
  {
    slug: "attention-is-earned",
    title: "Attention Is Earned, Not Bought",
    category: "Creative",
    excerpt:
      "Why the best campaigns start with an idea worth stopping for — not a media budget.",
    date: "Coming Soon",
    readTime: "5 min",
    cover: "/assets/insights/placeholder-1.svg",
    placeholder: true,
    content: [
      "This article is a placeholder for future Pebble Media insights content.",
      "Replace with editorial content when available.",
    ],
  },
  {
    slug: "creative-testing-at-scale",
    title: "Creative Testing at Scale",
    category: "Performance",
    excerpt:
      "How performance creative becomes a growth engine when strategy and iteration work together.",
    date: "Coming Soon",
    readTime: "6 min",
    cover: "/assets/insights/placeholder-2.svg",
    placeholder: true,
    content: [
      "This article is a placeholder for future Pebble Media insights content.",
      "Replace with editorial content when available.",
    ],
  },
  {
    slug: "culture-as-creative-infrastructure",
    title: "Culture as Creative Infrastructure",
    category: "Culture",
    excerpt:
      "The brands that win aren't just visible — they're culturally relevant.",
    date: "Coming Soon",
    readTime: "4 min",
    cover: "/assets/insights/placeholder-3.svg",
    placeholder: true,
    content: [
      "This article is a placeholder for future Pebble Media insights content.",
      "Replace with editorial content when available.",
    ],
  },
];

export function getInsightBySlug(slug: string): Insight | undefined {
  return insights.find((i) => i.slug === slug);
}
