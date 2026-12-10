/**
 * Tests for the Journal presentation helpers (Phase 8B).
 *
 *   npm run journal:test
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  categoryHref,
  categoryToParam,
  formatArticleDate,
  formatReadingTime,
  resolveCategory,
  selectAdjacentArticles,
  selectHomepageArticles,
  selectListingArticles,
  selectRelatedArticles,
} from "../../src/lib/journal/present";
import { siteConfig } from "../../src/data/site";
import { getArticleJsonLd, serializeJsonLd } from "../../src/lib/journal/seo";
import {
  journalCategories,
  type JournalArticleSummary,
  type JournalCategory,
} from "../../src/lib/journal/schema";

function summary(
  slug: string,
  category: JournalCategory,
  publishedAt: string,
  featured = false,
): JournalArticleSummary {
  return {
    slug,
    title: `Title ${slug}`,
    category,
    excerpt: "An excerpt.",
    coverImage: `/assets/journal/${slug}.jpg`,
    coverAlt: "alt",
    author: "Pebble Media",
    publishedAt,
    featured,
    readingTime: { minutes: 3, words: 500 },
    href: `/journal/${slug}`,
  };
}

// Newest first, as the public API returns them.
const a = summary("a", "Creative Strategy", "2026-03-01", true);
const b = summary("b", "UGC & Content", "2026-02-01");
const c = summary("c", "Creative Strategy", "2026-01-15");
const d = summary("d", "Performance Marketing", "2026-01-01");
const all = [a, b, c, d];

describe("formatting", () => {
  it("formats ISO dates in UTC, independent of timezone", () => {
    assert.equal(formatArticleDate("2026-11-20"), "20 November 2026");
    assert.equal(formatArticleDate("2026-01-01"), "1 January 2026");
    assert.equal(formatArticleDate("2026-12-31"), "31 December 2026");
  });

  it("formats reading time", () => {
    assert.equal(formatReadingTime({ minutes: 1, words: 40 }), "1 min read");
    assert.equal(formatReadingTime({ minutes: 7, words: 1300 }), "7 min read");
  });
});

describe("category URLs", () => {
  it("maps every category to a unique URL-safe value", () => {
    const params = journalCategories.map(categoryToParam);
    assert.deepEqual(params, ["creative-strategy", "ugc-content", "performance-marketing"]);
    assert.equal(new Set(params).size, params.length);
  });

  it("builds hrefs (All has no query)", () => {
    assert.equal(categoryHref(null), "/journal");
    assert.equal(categoryHref("UGC & Content"), "/journal?category=ugc-content");
  });

  const available: JournalCategory[] = ["Creative Strategy", "UGC & Content"];

  it("resolves a valid category that has published articles", () => {
    assert.equal(resolveCategory("ugc-content", available), "UGC & Content");
    assert.equal(resolveCategory(["creative-strategy", "x"], available), "Creative Strategy");
  });

  it("treats everything else as All", () => {
    assert.equal(resolveCategory(undefined, available), null);
    assert.equal(resolveCategory("", available), null);
    assert.equal(resolveCategory("nope", available), null);
    assert.equal(resolveCategory("UGC & Content", available), null); // not the URL form
    // A real category with no published articles is not selectable.
    assert.equal(resolveCategory("performance-marketing", available), null);
    assert.equal(resolveCategory("__proto__", available), null);
  });
});

describe("homepage selection", () => {
  it("uses the featured article as lead and the next two newest as supporting", () => {
    const s = selectHomepageArticles(all, a);
    assert.equal(s.lead?.slug, "a");
    assert.deepEqual(s.supporting.map((x) => x.slug), ["b", "c"]);
  });

  it("keeps a featured article that is not the newest out of the supporting list", () => {
    const s = selectHomepageArticles(all, c);
    assert.equal(s.lead?.slug, "c");
    assert.deepEqual(s.supporting.map((x) => x.slug), ["a", "b"]);
  });

  it("falls back to the newest article when none is featured", () => {
    const s = selectHomepageArticles(all, null);
    assert.equal(s.lead?.slug, "a");
    assert.deepEqual(s.supporting.map((x) => x.slug), ["b", "c"]);
  });

  it("handles one article and no articles", () => {
    assert.deepEqual(selectHomepageArticles([a], a), { lead: a, supporting: [] });
    assert.deepEqual(selectHomepageArticles([], null), { lead: null, supporting: [] });
  });
});

describe("listing selection", () => {
  it("shows the featured story once, outside the archive, on the All view", () => {
    const s = selectListingArticles(all, a, null);
    assert.equal(s.featured?.slug, "a");
    assert.deepEqual(s.archive.map((x) => x.slug), ["b", "c", "d"]);
  });

  it("never invents a featured story", () => {
    const s = selectListingArticles(all, null, null);
    assert.equal(s.featured, null);
    assert.deepEqual(s.archive.map((x) => x.slug), ["a", "b", "c", "d"]);
  });

  it("filters by category and includes the featured article when it matches", () => {
    const s = selectListingArticles(all, a, "Creative Strategy");
    assert.equal(s.featured, null);
    assert.deepEqual(s.archive.map((x) => x.slug), ["a", "c"]);
  });

  it("returns an empty archive for no articles", () => {
    assert.deepEqual(selectListingArticles([], null, null), { featured: null, archive: [] });
  });
});

describe("related articles", () => {
  it("lists same-category articles first, then the newest others", () => {
    assert.deepEqual(selectRelatedArticles(all, "a", 2).map((x) => x.slug), ["c", "b"]);
    assert.deepEqual(selectRelatedArticles(all, "d", 2).map((x) => x.slug), ["a", "b"]);
  });

  it("never includes the article itself and honours the limit", () => {
    for (const article of all) {
      const related = selectRelatedArticles(all, article.slug, 3);
      assert.ok(related.every((x) => x.slug !== article.slug));
      assert.equal(related.length, 3);
    }
    assert.equal(selectRelatedArticles(all, "a", 1).length, 1);
  });

  it("works with one article per category (the launch set)", () => {
    const three = [d, b, a].map((x, i) => ({ ...x, category: journalCategories[i] }));
    for (const article of three) {
      const related = selectRelatedArticles(three, article.slug, 2);
      assert.equal(related.length, 2);
      assert.ok(related.every((x) => x.slug !== article.slug));
    }
  });

  it("returns nothing, never placeholders, when there is nothing to show", () => {
    assert.deepEqual(selectRelatedArticles([a], "a"), []);
    assert.deepEqual(selectRelatedArticles(all, "missing"), []);
    assert.deepEqual(selectRelatedArticles(all, "a", 0), []);
    assert.deepEqual(selectRelatedArticles([], "a"), []);
  });
});

describe("previous / next articles", () => {
  it("follows the Journal order", () => {
    assert.deepEqual(selectAdjacentArticles(all, "b"), { previous: a, next: c });
  });

  it("has no neighbour past either end", () => {
    assert.deepEqual(selectAdjacentArticles(all, "a"), { previous: null, next: b });
    assert.deepEqual(selectAdjacentArticles(all, "d"), { previous: c, next: null });
  });

  it("handles a single article and an unknown slug", () => {
    assert.deepEqual(selectAdjacentArticles([a], "a"), { previous: null, next: null });
    assert.deepEqual(selectAdjacentArticles(all, "zzz"), { previous: null, next: null });
  });
});

describe("article structured data", () => {
  const ld = getArticleJsonLd(summary("why-creative-testing-matters", "Creative Strategy", "2026-11-15"));
  const graph = ld["@graph"] as Array<Record<string, unknown>>;
  const article = graph.find((n) => n["@type"] === "Article")!;
  const crumbs = graph.find((n) => n["@type"] === "BreadcrumbList")!;

  it("describes the article with absolute URLs on the configured site", () => {
    assert.equal(ld["@context"], "https://schema.org");
    assert.equal(article.headline, "Title why-creative-testing-matters");
    assert.deepEqual(article.image, [`${siteConfig.url}/assets/journal/why-creative-testing-matters.jpg`]);
    assert.equal(article.datePublished, "2026-11-15T00:00:00.000Z");
    assert.deepEqual(article.mainEntityOfPage, {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/journal/why-creative-testing-matters`,
    });
    assert.equal((article.publisher as { name: string }).name, "Pebble Media");
  });

  it("has a Home / Journal / article breadcrumb trail", () => {
    const items = crumbs.itemListElement as Array<{ position: number; name: string; item: string }>;
    assert.deepEqual(items.map((i) => i.position), [1, 2, 3]);
    assert.deepEqual(items.map((i) => i.name), ["Home", "Journal", "Title why-creative-testing-matters"]);
    assert.ok(items.every((i) => i.item.startsWith(siteConfig.url)));
  });

  it("is escaped so it cannot close the script tag", () => {
    const out = serializeJsonLd({ headline: "</script><b>" });
    assert.ok(!out.includes("<"));
    assert.equal(JSON.parse(out).headline, "</script><b>");
  });
});