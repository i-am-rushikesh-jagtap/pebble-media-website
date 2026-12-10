import type {
  JournalArticleSummary,
  JournalCategory,
  ReadingTime,
} from "./schema";

/**
 * Presentation helpers shared by the homepage Journal section and /journal.
 * Pure functions over the public (published-only) summaries from
 * `./articles`: they never load content themselves.
 */

const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** `2026-11-20` → `20 November 2026` (UTC, so it never shifts by timezone). */
export function formatArticleDate(isoDate: string): string {
  return DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
}

/** `{ minutes: 4 }` → `4 min read`. */
export function formatReadingTime(readingTime: ReadingTime): string {
  return `${readingTime.minutes} min read`;
}

/** URL-safe query value for a category, e.g. `UGC & Content` → `ugc-content`. */
export function categoryToParam(category: JournalCategory): string {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** `/journal` or `/journal?category=…`. `null` means "All". */
export function categoryHref(category: JournalCategory | null): string {
  return category ? `/journal?category=${categoryToParam(category)}` : "/journal";
}

/**
 * Resolve the `?category=` value to a category that currently has published
 * articles. Anything else (missing, unknown, repeated, or a category with no
 * published articles) means "All".
 */
export function resolveCategory(
  raw: string | string[] | undefined,
  available: readonly JournalCategory[],
): JournalCategory | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return null;
  return available.find((c) => categoryToParam(c) === value) ?? null;
}

/**
 * Homepage selection: a lead story (the featured article, or the newest
 * published one when nothing is featured) and up to two supporting previews.
 * `articles` must already be sorted newest first.
 */
export function selectHomepageArticles(
  articles: readonly JournalArticleSummary[],
  featured: JournalArticleSummary | null,
): { lead: JournalArticleSummary | null; supporting: JournalArticleSummary[] } {
  const lead = featured ?? articles[0] ?? null;
  if (!lead) return { lead: null, supporting: [] };
  return {
    lead,
    supporting: articles.filter((a) => a.slug !== lead.slug).slice(0, 2),
  };
}

/**
 * Related reading for an article page: other articles from the same category
 * first, then the newest remaining ones, so the section stays useful while
 * the Journal is small. Never includes the article itself and never pads with
 * placeholders. `articles` must already be sorted newest first.
 */
export function selectRelatedArticles(
  articles: readonly JournalArticleSummary[],
  slug: string,
  limit = 2,
): JournalArticleSummary[] {
  const current = articles.find((a) => a.slug === slug);
  if (!current || !Number.isInteger(limit) || limit <= 0) return [];
  const others = articles.filter((a) => a.slug !== slug);
  return [
    ...others.filter((a) => a.category === current.category),
    ...others.filter((a) => a.category !== current.category),
  ].slice(0, limit);
}

/**
 * Previous / next article in the Journal's own order (newest first). The ends
 * of the list simply have no neighbour on that side.
 */
export function selectAdjacentArticles(
  articles: readonly JournalArticleSummary[],
  slug: string,
): { previous: JournalArticleSummary | null; next: JournalArticleSummary | null } {
  const index = articles.findIndex((a) => a.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: articles[index - 1] ?? null,
    next: articles[index + 1] ?? null,
  };
}

/**
 * /journal selection. The featured story is shown only on the unfiltered
 * view (and never invented), and is then left out of the archive so it
 * isn't repeated. A category view lists every matching article.
 */
export function selectListingArticles(
  articles: readonly JournalArticleSummary[],
  featured: JournalArticleSummary | null,
  category: JournalCategory | null,
): { featured: JournalArticleSummary | null; archive: JournalArticleSummary[] } {
  if (category) {
    return {
      featured: null,
      archive: articles.filter((a) => a.category === category),
    };
  }
  return {
    featured,
    archive: featured ? articles.filter((a) => a.slug !== featured.slug) : [...articles],
  };
}
