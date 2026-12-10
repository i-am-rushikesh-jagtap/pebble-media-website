import { z } from "zod";

/**
 * Journal article schema. This is the single source of truth for article
 * metadata: the loader validates every `content/journal/*.mdx` file against it
 * and every public type below is derived from it.
 */

/** Public URL prefix for article pages (`/journal/[slug]`). */
export const JOURNAL_BASE_PATH = "/journal";

/**
 * Route param that is never a real article (it is not a valid slug). It is
 * prerendered as a static 404 and is where the proxy sends every unknown
 * `/journal/<slug>` so the response carries a true HTTP 404.
 */
export const JOURNAL_MISSING_SLUG = "_missing";

/** Cover images must live here (relative to `public/`). */
export const JOURNAL_IMAGE_DIR = "/assets/journal/";

/** Valid categories, in the order they should be presented. */
export const journalCategories = [
  "Creative Strategy",
  "UGC & Content",
  "Performance Marketing",
] as const;

export type JournalCategory = (typeof journalCategories)[number];

export function isJournalCategory(value: unknown): value is JournalCategory {
  return (
    typeof value === "string" &&
    (journalCategories as readonly string[]).includes(value)
  );
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const COVER_PATTERN = /^\/assets\/journal\/[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9_-]+)*\.(?:jpe?g|png|webp|avif|svg)$/;

export function isValidSlug(value: unknown): value is string {
  return (
    typeof value === "string" && value.length <= 100 && SLUG_PATTERN.test(value)
  );
}

/** True for a real calendar date written as `YYYY-MM-DD`. */
export function isValidIsoDate(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = DATE_PATTERN.exec(value);
  if (!match) return false;
  const [, y, m, d] = match.map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

export function isValidCoverImagePath(value: unknown): value is string {
  return typeof value === "string" && COVER_PATTERN.test(value);
}

const requiredText = (label: string, max: number, min = 1) =>
  z
    .string({ error: `${label} is required and must be text` })
    .trim()
    .min(min, {
      error:
        min === 1
          ? `${label} cannot be empty`
          : `${label} must be at least ${min} characters`,
    })
    .max(max, { error: `${label} must be at most ${max} characters` });

export const frontmatterSchema = z
  .object({
    title: requiredText("title", 120),
    slug: z
      .string({ error: "slug is required and must be text" })
      .refine(isValidSlug, {
        error:
          'slug must be URL-safe: lowercase letters, numbers and single hyphens only, max 100 characters (e.g. "why-creative-testing-matters")',
      }),
    category: z.enum(journalCategories, {
      error: `category must be one of: ${journalCategories
        .map((c) => `"${c}"`)
        .join(", ")}`,
    }),
    excerpt: requiredText("excerpt", 300, 20),
    coverImage: z
      .string({ error: "coverImage is required and must be text" })
      .refine(isValidCoverImagePath, {
        error: `coverImage must be a root-relative path like "${JOURNAL_IMAGE_DIR}example.jpg" (lowercase file name, .jpg/.jpeg/.png/.webp/.avif/.svg)`,
      }),
    coverAlt: requiredText("coverAlt", 200),
    author: requiredText("author", 80),
    publishedAt: z
      .string({ error: "publishedAt must be a date written as YYYY-MM-DD" })
      .refine(isValidIsoDate, {
        error: "publishedAt must be a real calendar date written as YYYY-MM-DD",
      })
      .optional(),
    featured: z
      .boolean({ error: "featured must be true or false" })
      .default(false),
    published: z.boolean({
      error: "published is required and must be true or false",
    }),
  })
  // Unknown keys are almost always typos (`publishAt`, `cover`...).
  .strict()
  .superRefine((value, ctx) => {
    if (value.published && !value.publishedAt) {
      ctx.addIssue({
        code: "custom",
        path: ["publishedAt"],
        message:
          "publishedAt is required when published is true (YYYY-MM-DD, the real publication date)",
      });
    }
  });

export type Frontmatter = z.infer<typeof frontmatterSchema>;

export type ReadingTime = {
  /** Whole minutes, never below 1. */
  minutes: number;
  words: number;
};

/** What every public listing/card needs. Never includes the article body. */
export type JournalArticleSummary = {
  slug: string;
  title: string;
  category: JournalCategory;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  author: string;
  /** `YYYY-MM-DD` */
  publishedAt: string;
  featured: boolean;
  readingTime: ReadingTime;
  /** `/journal/[slug]` */
  href: string;
};

/** A published article including its raw MDX body. */
export type JournalArticle = JournalArticleSummary & {
  /** Raw MDX source (frontmatter removed). Render with `renderArticleContent`. */
  content: string;
};

export function journalArticlePath(slug: string): string {
  return `${JOURNAL_BASE_PATH}/${slug}`;
}
