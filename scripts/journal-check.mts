/**
 * Validates every file in content/journal (drafts included) and prints a
 * summary. Exits with code 1 and a readable report if anything is invalid.
 *
 *   npm run journal:check
 */
import { JournalContentError } from "../src/lib/journal/errors";
import { loadArticlesFromDir } from "../src/lib/journal/loader";

try {
  const articles = loadArticlesFromDir();
  const published = articles.filter((a) => a.frontmatter.published);

  console.log(
    `Journal content OK: ${articles.length} article${articles.length === 1 ? "" : "s"} (${published.length} published, ${articles.length - published.length} draft).\n`,
  );
  for (const a of articles) {
    const f = a.frontmatter;
    console.log(
      `  ${f.published ? "PUBLISHED" : "draft    "}  ${f.slug}  [${f.category}]  ${a.readingTime.minutes} min (${a.readingTime.words} words)  ${f.publishedAt ?? "no publishedAt"}`,
    );
  }
} catch (error) {
  if (error instanceof JournalContentError) {
    console.error(error.message);
  } else {
    console.error(error);
  }
  process.exit(1);
}
