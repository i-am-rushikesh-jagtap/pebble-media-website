import {
  JOURNAL_CONTENT_DIR,
  loadArticlesFromDir,
  type LoadedArticle,
  type LoadOptions,
} from "./loader";
import {
  isJournalCategory,
  isValidSlug,
  journalArticlePath,
  journalCategories,
  type JournalArticle,
  type JournalArticleSummary,
  type JournalCategory,
} from "./schema";

/**
 * Public Journal data API. Everything here is built from PUBLISHED articles
 * only: a draft is filtered out before any value is created, so it cannot
 * leak through listings, lookups, categories or static params.
 */

type PublishedLoaded = LoadedArticle & {
  frontmatter: LoadedArticle["frontmatter"] & {
    published: true;
    publishedAt: string;
  };
};

function isPublished(article: LoadedArticle): article is PublishedLoaded {
  return article.frontmatter.published === true && !!article.frontmatter.publishedAt;
}

function toSummary(article: PublishedLoaded): JournalArticleSummary {
  const f = article.frontmatter;
  return {
    slug: f.slug,
    title: f.title,
    category: f.category,
    excerpt: f.excerpt,
    coverImage: f.coverImage,
    coverAlt: f.coverAlt,
    author: f.author,
    publishedAt: f.publishedAt,
    featured: f.featured,
    readingTime: { ...article.readingTime },
    href: journalArticlePath(f.slug),
  };
}

/** Newest first; ties broken by slug so the order is always deterministic. */
function byNewest(a: JournalArticleSummary, b: JournalArticleSummary): number {
  if (a.publishedAt !== b.publishedAt) return a.publishedAt < b.publishedAt ? 1 : -1;
  return a.slug.localeCompare(b.slug, "en");
}

export type JournalCategoryCount = { category: JournalCategory; count: number };

/**
 * Build the public API over a content source. The default instance below uses
 * `content/journal`; tests pass their own source.
 */
export function createJournalApi(loadAll: () => LoadedArticle[]) {
  const published = () => loadAll().filter(isPublished);

  function getAllPublishedArticles(): JournalArticleSummary[] {
    return published().map(toSummary).sort(byNewest);
  }

  /** Slugs for `generateStaticParams()`. Published articles only. */
  function getPublishedArticleSlugs(): string[] {
    return getAllPublishedArticles().map((a) => a.slug);
  }

  /** The newest published article marked `featured: true`, or `null`. */
  function getFeaturedArticle(): JournalArticleSummary | null {
    return getAllPublishedArticles().find((a) => a.featured) ?? null;
  }

  /** A published article with its MDX body, or `null` (unknown, invalid or draft). */
  function getArticleBySlug(slug: string): JournalArticle | null {
    if (!isValidSlug(slug)) return null;
    const match = published().find((a) => a.frontmatter.slug === slug);
    return match ? { ...toSummary(match), content: match.content } : null;
  }

  function getPublishedArticlesByCategory(category: string): JournalArticleSummary[] {
    if (!isJournalCategory(category)) return [];
    return getAllPublishedArticles().filter((a) => a.category === category);
  }

  /**
   * Other published articles in the same category, newest first.
   * `limit` defaults to 3; unknown slugs (or drafts) return `[]`.
   */
  function getRelatedArticles(slug: string, limit = 3): JournalArticleSummary[] {
    if (!Number.isInteger(limit) || limit <= 0) return [];
    const current = getAllPublishedArticles().find((a) => a.slug === slug);
    if (!current) return [];
    return getAllPublishedArticles()
      .filter((a) => a.category === current.category && a.slug !== current.slug)
      .slice(0, limit);
  }

  /** Categories that have at least one published article, in canonical order. */
  function getAllJournalCategories(): JournalCategoryCount[] {
    const all = getAllPublishedArticles();
    return journalCategories
      .map((category) => ({
        category,
        count: all.filter((a) => a.category === category).length,
      }))
      .filter((entry) => entry.count > 0);
  }

  return {
    getAllPublishedArticles,
    getPublishedArticleSlugs,
    getFeaturedArticle,
    getArticleBySlug,
    getPublishedArticlesByCategory,
    getRelatedArticles,
    getAllJournalCategories,
  };
}

// ---------------------------------------------------------------------------
// Default instance bound to `content/journal`.
//
// Production builds read the directory once. In development it is re-read on
// every call so edits to an .mdx file show up without restarting the server.
// ---------------------------------------------------------------------------

let cached: LoadedArticle[] | undefined;

export function loadJournalContent(options?: LoadOptions): LoadedArticle[] {
  if (process.env.NODE_ENV !== "production") {
    return loadArticlesFromDir(JOURNAL_CONTENT_DIR, options);
  }
  cached ??= loadArticlesFromDir(JOURNAL_CONTENT_DIR, options);
  return cached;
}

const api = createJournalApi(() => loadJournalContent());

export const {
  getAllPublishedArticles,
  getPublishedArticleSlugs,
  getFeaturedArticle,
  getArticleBySlug,
  getPublishedArticlesByCategory,
  getRelatedArticles,
  getAllJournalCategories,
} = api;
