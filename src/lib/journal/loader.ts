import fs from "node:fs";
import path from "node:path";
import { LineCounter, parseDocument } from "yaml";
import { JournalContentError, type JournalIssue } from "./errors";
import { findMdxProblem } from "./mdx";
import { estimateReadingTime } from "./reading-time";
import { frontmatterSchema, type Frontmatter, type ReadingTime } from "./schema";

/**
 * Low-level content loader. It reads and validates EVERY file in the content
 * directory, drafts included, and throws if anything is wrong.
 *
 * Pages must not use this directly: import from `./articles`, which only ever
 * exposes published articles.
 */

export const JOURNAL_CONTENT_DIR = path.join(process.cwd(), "content", "journal");
export const PUBLIC_DIR = path.join(process.cwd(), "public");

export type LoadedArticle = {
  /** Path relative to the project root (for messages). */
  file: string;
  frontmatter: Frontmatter;
  /** Raw MDX body with the frontmatter removed. */
  content: string;
  readingTime: ReadingTime;
};

export type LoadOptions = {
  /** Where cover images are resolved from. Defaults to `<project>/public`. */
  publicDir?: string;
  /** Used only to print project-relative paths. Defaults to `process.cwd()`. */
  rootDir?: string;
};

const FRONTMATTER = /^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/;

function normalise(raw: string): string {
  return raw.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
}

function toPosix(p: string): string {
  return p.split(path.sep).join("/");
}

/** `YYYY-MM-DD` dates are parsed by YAML as Date objects; turn them back. */
function dateToString(value: unknown): unknown {
  return value instanceof Date && !Number.isNaN(value.getTime())
    ? value.toISOString().slice(0, 10)
    : value;
}

function parseFile(
  absolutePath: string,
  relFile: string,
  publicDir: string,
): { article?: LoadedArticle; issues: JournalIssue[] } {
  const issues: JournalIssue[] = [];
  const raw = normalise(fs.readFileSync(/*turbopackIgnore: true*/ absolutePath, "utf8"));

  const match = FRONTMATTER.exec(raw);
  if (!match) {
    return {
      issues: [
        {
          file: relFile,
          line: 1,
          message:
            "missing frontmatter: the file must start with a `---` line, the metadata, then a closing `---` line",
        },
      ],
    };
  }

  // --- frontmatter (YAML) ---
  const lineCounter = new LineCounter();
  const doc = parseDocument(match[1], {
    prettyErrors: false,
    uniqueKeys: true,
    lineCounter,
  });
  if (doc.errors.length > 0) {
    for (const err of doc.errors) {
      const at = lineCounter.linePos(err.pos[0]);
      issues.push({
        file: relFile,
        // +1 for the opening `---` line
        line: at.line + 1,
        column: at.col,
        message: `invalid frontmatter YAML: ${err.message.split("\n")[0]}`,
      });
    }
    return { issues };
  }
  const data = doc.toJS() as unknown;
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    return {
      issues: [
        {
          file: relFile,
          message: "frontmatter must be a list of `key: value` pairs",
        },
      ],
    };
  }
  const fields = {
    ...(data as Record<string, unknown>),
  };
  if ("publishedAt" in fields) fields.publishedAt = dateToString(fields.publishedAt);

  const parsed = frontmatterSchema.safeParse(fields);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const field =
        issue.code === "unrecognized_keys"
          ? undefined
          : issue.path.join(".") || undefined;
      issues.push({
        file: relFile,
        field,
        message:
          issue.code === "invalid_type" && issue.input === undefined
            ? "is required but missing"
            : issue.message,
      });
    }
  }

  // --- body (MDX) ---
  const body = raw.slice(match[0].length);
  // Lines before the body: opening `---`, the metadata, closing `---`.
  const bodyOffset = match[0].replace(/\n$/, "").split("\n").length;
  const mdxProblem = findMdxProblem(body);
  if (mdxProblem) {
    issues.push({
      file: relFile,
      line: mdxProblem.line ? mdxProblem.line + bodyOffset : undefined,
      column: mdxProblem.column,
      message: `invalid MDX: ${mdxProblem.message}`,
    });
  }

  if (!parsed.success) return { issues };
  const frontmatter = parsed.data;

  // Published articles must be complete; drafts may be unfinished.
  if (frontmatter.published) {
    if (body.trim().length === 0) {
      issues.push({ file: relFile, message: "published article has an empty body" });
    }
    const coverFile = path.join(/*turbopackIgnore: true*/ publicDir, frontmatter.coverImage);
    if (!fs.existsSync(/*turbopackIgnore: true*/ coverFile)) {
      issues.push({
        file: relFile,
        field: "coverImage",
        message: `file not found: public${frontmatter.coverImage} (required before an article can be published)`,
      });
    }
  }

  if (issues.length > 0) return { issues };
  return {
    issues,
    article: {
      file: relFile,
      frontmatter,
      content: body,
      readingTime: estimateReadingTime(body),
    },
  };
}

/**
 * Load and validate every article in `dir`. Throws a `JournalContentError`
 * listing all problems (invalid frontmatter, invalid MDX, duplicate slugs,
 * unexpected files). Drafts are validated too, so mistakes are caught before
 * an article is ever published.
 */
export function loadArticlesFromDir(
  dir: string = JOURNAL_CONTENT_DIR,
  options: LoadOptions = {},
): LoadedArticle[] {
  const publicDir = options.publicDir ?? PUBLIC_DIR;
  const rootDir = options.rootDir ?? process.cwd();
  const rel = (p: string) => toPosix(path.relative(rootDir, p) || p);

  if (!fs.existsSync(/*turbopackIgnore: true*/ dir) ||
    !fs.statSync(/*turbopackIgnore: true*/ dir).isDirectory()) {
    throw new JournalContentError([
      { file: rel(dir), message: "Journal content directory not found" },
    ]);
  }

  const issues: JournalIssue[] = [];
  const articles: LoadedArticle[] = [];

  const entries = fs
    .readdirSync(/*turbopackIgnore: true*/ dir, { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith("."))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));

  for (const entry of entries) {
    const absolute = path.join(/*turbopackIgnore: true*/ dir, entry.name);
    if (!entry.isFile() || path.extname(entry.name) !== ".mdx") {
      issues.push({
        file: rel(absolute),
        message: "unexpected item: the Journal directory may only contain .mdx article files",
      });
      continue;
    }
    const result = parseFile(absolute, rel(absolute), publicDir);
    issues.push(...result.issues);
    if (result.article) articles.push(result.article);
  }

  // Duplicate slugs (case-insensitive, though the schema already forces lowercase).
  const bySlug = new Map<string, LoadedArticle[]>();
  for (const article of articles) {
    const key = article.frontmatter.slug.toLowerCase();
    bySlug.set(key, [...(bySlug.get(key) ?? []), article]);
  }
  for (const [slug, group] of bySlug) {
    if (group.length < 2) continue;
    for (const article of group) {
      const others = group.filter((a) => a !== article).map((a) => a.file);
      issues.push({
        file: article.file,
        field: "slug",
        message: `duplicate slug "${slug}" (also used by ${others.join(", ")})`,
      });
    }
  }

  if (issues.length > 0) throw new JournalContentError(issues);
  return articles;
}
