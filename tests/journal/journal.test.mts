/**
 * Journal content foundation tests (Node's built-in test runner).
 *
 *   npm run journal:test
 *
 * Every test builds its own throwaway content directory, so nothing here
 * depends on, or changes, the real articles (except the first group, which
 * validates them read-only).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  createJournalApi,
  getAllJournalCategories,
  getAllPublishedArticles,
  getArticleBySlug,
  getFeaturedArticle,
  getPublishedArticleSlugs,
} from "../../src/lib/journal/articles";
import { JournalContentError } from "../../src/lib/journal/errors";
import { loadArticlesFromDir } from "../../src/lib/journal/loader";
import { renderArticleContent } from "../../src/lib/journal/mdx";
import { estimateReadingTime } from "../../src/lib/journal/reading-time";
import { getArticleMetadata } from "../../src/lib/journal/seo";

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const roots: string[] = [];
after(() => {
  for (const root of roots) fs.rmSync(root, { recursive: true, force: true });
});

type Fields = Record<string, string | boolean | null | undefined>;

function validFields(slug: string, overrides: Fields = {}): Fields {
  return {
    title: `Title of ${slug}`,
    slug,
    category: "Creative Strategy",
    excerpt: "A perfectly reasonable excerpt for this article.",
    coverImage: `/assets/journal/${slug}.jpg`,
    coverAlt: "Descriptive alt text",
    author: "Pebble Media",
    publishedAt: "2026-01-01",
    featured: false,
    published: true,
    ...overrides,
  };
}

function yaml(fields: Fields): string {
  return Object.entries(fields)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) =>
      typeof v === "string" ? `${k}: ${JSON.stringify(v)}` : `${k}: ${v}`,
    )
    .join("\n");
}

function article(fields: Fields, body = "## Heading\n\nSome body text.\n"): string {
  return `---\n${yaml(fields)}\n---\n\n${body}`;
}

type Fixture = { content: string; pub: string };

function fixture(
  files: Record<string, string>,
  covers: string[] = [],
): Fixture {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "journal-test-"));
  roots.push(root);
  const content = path.join(root, "content", "journal");
  const pub = path.join(root, "public");
  fs.mkdirSync(content, { recursive: true });
  fs.mkdirSync(path.join(pub, "assets", "journal"), { recursive: true });
  for (const [name, text] of Object.entries(files)) {
    fs.writeFileSync(path.join(content, name), text);
  }
  for (const cover of covers) {
    fs.writeFileSync(path.join(pub, "assets", "journal", cover), "x");
  }
  return { content, pub };
}

function load(f: Fixture) {
  return loadArticlesFromDir(f.content, { publicDir: f.pub, rootDir: path.dirname(path.dirname(f.content)) });
}

function api(f: Fixture) {
  return createJournalApi(() => load(f));
}

function issuesOf(f: Fixture) {
  try {
    load(f);
  } catch (error) {
    assert.ok(error instanceof JournalContentError, `unexpected error: ${error}`);
    return error.issues;
  }
  assert.fail("expected the loader to throw a JournalContentError");
}

/** Run a single-file fixture with one bad field and return its issues. */
function badField(overrides: Fields, covers: string[] = []) {
  const f = fixture({ "a.mdx": article(validFields("a", overrides)) }, covers);
  return issuesOf(f);
}

// ---------------------------------------------------------------------------
// 1. The real content directory
// ---------------------------------------------------------------------------

describe("real content/journal", () => {
  it("validates all three launch articles", () => {
    const articles = loadArticlesFromDir();
    assert.deepEqual(
      articles.map((a) => a.frontmatter.slug).sort(),
      [
        "beyond-clicks-performance-marketing",
        "ugc-that-converts",
        "why-creative-testing-matters",
      ],
    );
  });

  const launchSlugs = [
    "why-creative-testing-matters",
    "ugc-that-converts",
    "beyond-clicks-performance-marketing",
  ];

  it("publishes every launch article with a real date and no hand-set reading time", () => {
    for (const a of loadArticlesFromDir()) {
      assert.equal(a.frontmatter.published, true, a.file);
      assert.equal(a.frontmatter.publishedAt, "2026-11-15", a.file);
      assert.ok(a.readingTime.minutes >= 4 && a.readingTime.words > 1000, a.file);
    }
  });

  it("exposes all three launch articles publicly, newest first with ties by slug", () => {
    assert.deepEqual(
      getAllPublishedArticles().map((a) => a.slug),
      [
        "beyond-clicks-performance-marketing",
        "ugc-that-converts",
        "why-creative-testing-matters",
      ],
    );
    assert.deepEqual([...getPublishedArticleSlugs()].sort(), [...launchSlugs].sort());
    assert.equal(getFeaturedArticle()?.slug, "why-creative-testing-matters");
    assert.equal(
      getAllPublishedArticles().filter((a) => a.featured).length,
      1,
      "only the flagship article is featured",
    );
    assert.deepEqual(
      getAllJournalCategories().map((c) => c.category),
      ["Creative Strategy", "UGC & Content", "Performance Marketing"],
    );
    for (const slug of launchSlugs) {
      const article = getArticleBySlug(slug);
      assert.ok(article, slug);
      assert.ok(article.content.length > 4000, `${slug} has its full body`);
      assert.ok(!/outline|lorem ipsum|TODO/i.test(article.content), slug);
    }
  });
});

// ---------------------------------------------------------------------------
// 2. Validation and error handling
// ---------------------------------------------------------------------------

describe("frontmatter validation", () => {
  it("accepts a complete published article", () => {
    const f = fixture({ "a.mdx": article(validFields("a")) }, ["a.jpg"]);
    assert.equal(load(f).length, 1);
  });

  it("reports a missing required field with the file and field name", () => {
    const fields = validFields("a");
    delete fields.title;
    const f = fixture({ "a.mdx": article(fields) }, ["a.jpg"]);
    const [issue] = issuesOf(f);
    assert.equal(issue.field, "title");
    assert.match(issue.file, /a\.mdx$/);
    assert.match(issue.message, /required/);
  });

  it("rejects an empty title", () => {
    const [issue] = badField({ title: "   " }, ["a.jpg"]);
    assert.equal(issue.field, "title");
    assert.match(issue.message, /empty/);
  });

  for (const slug of ["Has-Capitals", "has spaces", "trailing-", "-leading", "double--hyphen", "under_score", "ünïcode", "a/b", ""]) {
    it(`rejects non-URL-safe slug ${JSON.stringify(slug)}`, () => {
      const issues = badField({ slug }, []);
      assert.ok(issues.some((i) => i.field === "slug"), JSON.stringify(issues));
    });
  }

  for (const publishedAt of ["2026-02-30", "2026-13-01", "20-11-2026", "tomorrow", "2026-1-5"]) {
    it(`rejects invalid date ${JSON.stringify(publishedAt)}`, () => {
      const issues = badField({ publishedAt }, ["a.jpg"]);
      assert.ok(issues.some((i) => i.field === "publishedAt"), JSON.stringify(issues));
    });
  }

  it("accepts an unquoted YAML date", () => {
    const text = article(validFields("a", { publishedAt: undefined })).replace(
      "published: true",
      "publishedAt: 2026-03-04\npublished: true",
    );
    const f = fixture({ "a.mdx": text }, ["a.jpg"]);
    assert.equal(load(f)[0].frontmatter.publishedAt, "2026-03-04");
  });

  it("rejects an unknown category and lists the valid ones", () => {
    const [issue] = badField({ category: "Cooking" }, ["a.jpg"]);
    assert.equal(issue.field, "category");
    assert.match(issue.message, /Creative Strategy/);
  });

  for (const coverImage of ["creative.jpg", "/assets/other/x.jpg", "/assets/journal/x.gif", "/assets/journal/../secret.jpg", "https://example.com/x.jpg", "/assets/journal/UPPER.jpg", ""]) {
    it(`rejects malformed coverImage ${JSON.stringify(coverImage)}`, () => {
      const issues = badField({ coverImage }, []);
      assert.ok(issues.some((i) => i.field === "coverImage"), JSON.stringify(issues));
    });
  }

  it("rejects unknown frontmatter keys (typos)", () => {
    const issues = badField({ publishAt: "2026-01-01" }, ["a.jpg"]);
    assert.ok(issues.some((i) => /publishAt/.test(i.message)), JSON.stringify(issues));
  });

  it("requires publishedAt when published is true", () => {
    const issues = badField({ publishedAt: undefined }, ["a.jpg"]);
    assert.ok(issues.some((i) => i.field === "publishedAt"));
  });

  it("requires published to be a boolean", () => {
    const issues = badField({ published: "yes" }, ["a.jpg"]);
    assert.ok(issues.some((i) => i.field === "published"));
  });

  it("reports every problem in a file at once", () => {
    const issues = badField({ title: "", category: "Nope", slug: "BAD SLUG" }, []);
    const fields = new Set(issues.map((i) => i.field));
    assert.ok(fields.has("title") && fields.has("category") && fields.has("slug"));
  });

  it("fails when frontmatter is missing", () => {
    const f = fixture({ "a.mdx": "# Just a heading\n" });
    const [issue] = issuesOf(f);
    assert.match(issue.message, /missing frontmatter/);
  });

  it("fails on malformed YAML with a line number", () => {
    const f = fixture({ "a.mdx": "---\ntitle: [unclosed\nslug: a\n---\n\nBody\n" });
    const [issue] = issuesOf(f);
    assert.match(issue.message, /invalid frontmatter YAML/);
    assert.ok(issue.line && issue.line >= 2);
  });

  it("fails on invalid MDX and points at the right file line", () => {
    const f = fixture({ "a.mdx": article(validFields("a"), "Fine paragraph.\n\n<Unclosed>\n") }, ["a.jpg"]);
    const [issue] = issuesOf(f);
    assert.match(issue.message, /invalid MDX/);
    // `---`, 10 frontmatter lines, `---`, blank, paragraph, blank, tag => tag is on file line 16
    assert.ok(issue.line !== undefined && issue.line >= 15, `line was ${issue.line}`);
  });

  it("validates MDX inside drafts too", () => {
    const f = fixture({ "a.mdx": article(validFields("a", { published: false, publishedAt: undefined }), "{ not valid") });
    assert.match(issuesOf(f)[0].message, /invalid MDX/);
  });

  it("rejects import/export statements in articles", () => {
    const f = fixture({ "a.mdx": article(validFields("a"), 'import x from "node:fs"\n\nBody\n') }, ["a.jpg"]);
    const [issue] = issuesOf(f);
    assert.match(issue.message, /not allowed/);
    assert.ok(issue.line && issue.line > 12, `line was ${issue.line}`);
  });

  it("rejects unexpected files in the content directory", () => {
    const f = fixture({ "a.mdx": article(validFields("a")), "notes.md": "# hi" }, ["a.jpg"]);
    const issues = issuesOf(f);
    assert.ok(issues.some((i) => /notes\.md$/.test(i.file)));
  });

  it("fails when the content directory is missing", () => {
    assert.throws(() => loadArticlesFromDir(path.join(os.tmpdir(), "definitely-missing-journal-dir")), JournalContentError);
  });
});

describe("duplicate slugs", () => {
  it("are detected and both files are named", () => {
    const f = fixture(
      {
        "one.mdx": article(validFields("same", { title: "One" })),
        "two.mdx": article(validFields("same", { title: "Two" })),
      },
      ["same.jpg"],
    );
    const issues = issuesOf(f);
    assert.equal(issues.length, 2);
    assert.ok(issues.every((i) => i.field === "slug" && /duplicate slug "same"/.test(i.message)));
    assert.match(issues[0].message, /two\.mdx/);
    assert.match(issues[1].message, /one\.mdx/);
  });

  it("are detected between a draft and a published article", () => {
    const f = fixture(
      {
        "one.mdx": article(validFields("same")),
        "two.mdx": article(validFields("same", { published: false, publishedAt: undefined })),
      },
      ["same.jpg"],
    );
    assert.equal(issuesOf(f).length, 2);
  });
});

describe("cover images", () => {
  it("must exist on disk for a published article", () => {
    const issues = badField({}, []); // valid fields, but no a.jpg created
    assert.equal(issues.length, 1);
    assert.equal(issues[0].field, "coverImage");
    assert.match(issues[0].message, /file not found/);
  });

  it("need not exist for a draft", () => {
    const f = fixture({ "a.mdx": article(validFields("a", { published: false, publishedAt: undefined })) });
    assert.equal(load(f).length, 1);
  });
});

// ---------------------------------------------------------------------------
// 3. Public API behaviour
// ---------------------------------------------------------------------------

describe("published vs draft filtering", () => {
  const f = fixture(
    {
      "live.mdx": article(validFields("live", { title: "Live Article" })),
      "secret.mdx": article(
        validFields("secret", { title: "Secret Draft Title", published: false, publishedAt: undefined, featured: true }),
        "Draft-only body text.",
      ),
    },
    ["live.jpg"],
  );
  const journal = api(f);

  it("lists only published articles", () => {
    assert.deepEqual(journal.getAllPublishedArticles().map((a) => a.slug), ["live"]);
    assert.deepEqual(journal.getPublishedArticleSlugs(), ["live"]);
  });

  it("does not return drafts by slug", () => {
    assert.equal(journal.getArticleBySlug("secret"), null);
    assert.ok(journal.getArticleBySlug("live"));
  });

  it("never selects a draft as featured, in categories or as related", () => {
    assert.equal(journal.getFeaturedArticle(), null);
    assert.deepEqual(journal.getAllJournalCategories(), [{ category: "Creative Strategy", count: 1 }]);
    assert.deepEqual(journal.getRelatedArticles("live"), []);
    assert.deepEqual(journal.getRelatedArticles("secret"), []);
  });

  it("leaks no draft text anywhere in public output", () => {
    const everything = JSON.stringify([
      journal.getAllPublishedArticles(),
      journal.getPublishedArticleSlugs(),
      journal.getFeaturedArticle(),
      journal.getArticleBySlug("live"),
      journal.getAllJournalCategories(),
      journal.getPublishedArticlesByCategory("Creative Strategy"),
    ]);
    assert.ok(!/secret|Draft-only/i.test(everything), everything);
  });

  it("publishing is a one-line change", () => {
    const g = fixture(
      { "now.mdx": article(validFields("now", { published: false, publishedAt: undefined })) },
      ["now.jpg"],
    );
    assert.equal(api(g).getArticleBySlug("now"), null);
    fs.writeFileSync(
      path.join(g.content, "now.mdx"),
      article(validFields("now")),
    );
    assert.ok(api(g).getArticleBySlug("now"));
  });
});

describe("invalid slugs return no public article", () => {
  const f = fixture({ "live.mdx": article(validFields("live")) }, ["live.jpg"]);
  const journal = api(f);
  for (const slug of ["", " ", "LIVE", "live/", "../live", "live.mdx", "%2e%2e", "nope", "live live", "__proto__", "constructor"]) {
    it(`getArticleBySlug(${JSON.stringify(slug)}) is null`, () => {
      assert.equal(journal.getArticleBySlug(slug), null);
    });
  }
  it("unknown categories return an empty list", () => {
    assert.deepEqual(journal.getPublishedArticlesByCategory("Cooking"), []);
    assert.deepEqual(journal.getPublishedArticlesByCategory(""), []);
  });
});

describe("sorting, featured and related", () => {
  const f = fixture(
    {
      "old.mdx": article(validFields("old", { publishedAt: "2026-01-05", category: "UGC & Content", featured: true })),
      "new.mdx": article(validFields("new", { publishedAt: "2026-03-20", category: "Creative Strategy" })),
      "mid.mdx": article(validFields("mid", { publishedAt: "2026-02-10", category: "Creative Strategy", featured: true })),
      "tie-b.mdx": article(validFields("tie-b", { publishedAt: "2026-02-10", category: "Creative Strategy" })),
      "tie-a.mdx": article(validFields("tie-a", { publishedAt: "2026-02-10", category: "Performance Marketing" })),
    },
    ["old.jpg", "new.jpg", "mid.jpg", "tie-b.jpg", "tie-a.jpg"],
  );
  const journal = api(f);

  it("sorts newest first with a deterministic tie-break", () => {
    assert.deepEqual(
      journal.getAllPublishedArticles().map((a) => a.slug),
      ["new", "mid", "tie-a", "tie-b", "old"],
    );
  });

  it("picks the newest featured article", () => {
    assert.equal(journal.getFeaturedArticle()?.slug, "mid");
  });

  it("filters by category (newest first)", () => {
    assert.deepEqual(
      journal.getPublishedArticlesByCategory("Creative Strategy").map((a) => a.slug),
      ["new", "mid", "tie-b"],
    );
  });

  it("lists categories with counts in canonical order", () => {
    assert.deepEqual(journal.getAllJournalCategories(), [
      { category: "Creative Strategy", count: 3 },
      { category: "UGC & Content", count: 1 },
      { category: "Performance Marketing", count: 1 },
    ]);
  });

  it("selects related articles by category, excluding the article itself", () => {
    assert.deepEqual(journal.getRelatedArticles("new").map((a) => a.slug), ["mid", "tie-b"]);
    assert.deepEqual(journal.getRelatedArticles("new", 1).map((a) => a.slug), ["mid"]);
    assert.deepEqual(journal.getRelatedArticles("old"), []);
    assert.deepEqual(journal.getRelatedArticles("new", 0), []);
    assert.deepEqual(journal.getRelatedArticles("missing"), []);
  });

  it("returns summaries without the body, and full articles with it", () => {
    assert.ok(!("content" in journal.getAllPublishedArticles()[0]));
    assert.match(journal.getArticleBySlug("new")?.content ?? "", /Some body text/);
    assert.equal(journal.getArticleBySlug("new")?.href, "/journal/new");
  });

  it("returns copies, so callers cannot corrupt the content", () => {
    const first = journal.getAllPublishedArticles();
    first[0].title = "mutated";
    assert.notEqual(journal.getAllPublishedArticles()[0].title, "mutated");
  });
});

describe("featured fallback", () => {
  it("returns null when nothing published is featured", () => {
    const f = fixture({ "a.mdx": article(validFields("a")) }, ["a.jpg"]);
    assert.equal(api(f).getFeaturedArticle(), null);
  });
});

// ---------------------------------------------------------------------------
// 4. Reading time
// ---------------------------------------------------------------------------

describe("reading time", () => {
  const words = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(" ");

  it("is never below one minute", () => {
    assert.deepEqual(estimateReadingTime(""), { words: 0, minutes: 1 });
    assert.equal(estimateReadingTime("one two three").minutes, 1);
  });

  it("uses 200 words per minute and rounds up", () => {
    assert.equal(estimateReadingTime(words(200)).minutes, 1);
    assert.equal(estimateReadingTime(words(201)).minutes, 2);
    assert.equal(estimateReadingTime(words(400)).minutes, 2);
    assert.equal(estimateReadingTime(words(401)).minutes, 3);
    assert.equal(estimateReadingTime(words(1000)).minutes, 5);
  });

  it("counts reading words, not Markdown/MDX syntax", () => {
    const source = [
      "## A heading",
      "",
      "Some **bold** and _italic_ text with a [link label](https://example.com/very/long/path).",
      "",
      "![ignored alt text](/assets/journal/x.jpg)",
      "",
      "- first item",
      "- second item",
      "",
      "<Callout tone=\"info\">Inside a component</Callout>",
      "",
      "{/* a comment that is not read */}",
    ].join("\n");
    // heading "A heading" = 2, paragraph "Some bold and italic text with a
    // link label" = 9, list "first item second item" = 4, component text
    // "Inside a component" = 3. The image, URL, tags and comment add nothing.
    assert.equal(estimateReadingTime(source).words, 18);
  });

  it("is computed from the real file body, not frontmatter", () => {
    const body = words(450);
    const f = fixture({ "a.mdx": article(validFields("a"), body) }, ["a.jpg"]);
    const [loaded] = load(f);
    assert.equal(loaded.readingTime.words, 450);
    assert.equal(loaded.readingTime.minutes, 3);
    assert.equal(api(f).getAllPublishedArticles()[0].readingTime.minutes, 3);
  });

  it("rejects a manually supplied readingTime in frontmatter", () => {
    const issues = badField({ readingTime: "5 min" }, ["a.jpg"]);
    assert.ok(issues.some((i) => /readingTime/.test(i.message)));
  });
});

// ---------------------------------------------------------------------------
// 5. Rendering and SEO helpers
// ---------------------------------------------------------------------------

describe("rendering", () => {
  it("renders an article body to HTML", async () => {
    const element = await renderArticleContent("## Hello\n\nA **bold** claim.");
    const html = renderToStaticMarkup(element);
    assert.match(html, /<h2>Hello<\/h2>/);
    assert.match(html, /<strong>bold<\/strong>/);
  });

  it("accepts component overrides for future styling", async () => {
    const element = await renderArticleContent("## Hello", {
      h2: ({ children }) => createElement("h2", { className: "custom" }, children),
    });
    assert.match(renderToStaticMarkup(element), /<h2 class="custom">Hello<\/h2>/);
  });
});

describe("article metadata", () => {
  it("builds title, description, canonical, Open Graph and cover metadata", () => {
    const f = fixture({ "a.mdx": article(validFields("a", { title: "T", excerpt: "An excerpt that is long enough." })) }, ["a.jpg"]);
    const summary = api(f).getAllPublishedArticles()[0];
    const meta = getArticleMetadata(summary);
    assert.equal(meta.title, "T");
    assert.equal(meta.description, "An excerpt that is long enough.");
    assert.equal(meta.alternates?.canonical, "/journal/a");
    assert.equal((meta.openGraph as { type: string }).type, "article");
    assert.equal(meta.openGraph?.title, "T");
    assert.deepEqual(meta.openGraph?.images, [{ url: "/assets/journal/a.jpg", alt: "Descriptive alt text" }]);
  });
});
