/**
 * Journal page copy (homepage section and /journal). Article content and
 * metadata live in `content/journal/*.mdx` and are read through
 * `@/lib/journal/articles`; nothing about individual articles belongs here.
 */
export const journalCopy = {
  index: "05",
  eyebrow: "The Journal",
  headline: [
    { text: "Thoughts that", accent: false },
    { text: "Move brands.", accent: true },
  ],
  /** Homepage section supporting text. */
  homeLead:
    "Perspectives, ideas and insights on creativity, advertising and the things that make brands grow.",
  /** /journal introduction. */
  pageLead:
    "Ideas worth exploring. Perspectives worth questioning. Insights that help brands move forward.",
  homeCta: "Explore all articles",
  readArticle: "Read article",
  featuredFlag: "Featured story",
  categoriesLabel: "Journal categories",
  allCategories: "All",
  empty: {
    headline: [
      { text: "Good ideas", accent: false },
      { text: "take time.", accent: true },
    ],
    text: "We're working on something worth reading. Check back soon.",
    pageCta: "Back to home",
  },
  page: {
    title: "The Journal",
    description:
      "Perspectives, ideas and insights on creativity, advertising and the things that make brands grow.",
  },
} as const;
