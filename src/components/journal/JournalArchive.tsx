import {
  getAllJournalCategories,
  getAllPublishedArticles,
  getFeaturedArticle,
} from "@/lib/journal/articles";
import { resolveCategory, selectListingArticles } from "@/lib/journal/present";
import { ArticleCard, FeatureStory } from "./ArticleViews";
import CategoryNav from "./CategoryNav";
import JournalMotion from "./JournalMotion";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/**
 * Featured story, category filter and article archive for /journal.
 *
 * This is the only part of the page that reads `searchParams`, so it is
 * rendered inside a Suspense boundary and the rest of the page stays static.
 * Everything comes from published articles via the Phase 8A API.
 *
 * Pagination / Load More: `archive` is the complete, newest-first list that
 * the grid renders. When the archive grows, slice it here (and add the
 * control after the grid); nothing else needs to change.
 */
export default async function JournalArchive({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { category: rawCategory } = await searchParams;

  const articles = getAllPublishedArticles();
  const categories = getAllJournalCategories().map((entry) => entry.category);
  const active = resolveCategory(rawCategory, categories);
  const { featured, archive } = selectListingArticles(
    articles,
    getFeaturedArticle(),
    active,
  );
  const count = active ? archive.length : articles.length;

  return (
    // Keyed by view so switching category replays the gentle entrance.
    <JournalMotion key={active ?? "all"} className="pm-jp-body">
      {featured ? (
        <section aria-label="Featured story" className="pm-jp-featured">
          <FeatureStory article={featured} variant="page" as="h2" priority />
        </section>
      ) : null}

      <section aria-labelledby="journal-archive-heading" className="pm-jp-archive">
        <h2 id="journal-archive-heading" className="sr-only">
          {active ?? "All articles"}
        </h2>
        <CategoryNav categories={categories} active={active} count={count} />

        {archive.length > 0 ? (
          <ul role="list" className="pm-jl-grid" data-count={archive.length}>
            {archive.map((article) => (
              <li key={article.slug}>
                <ArticleCard article={article} variant="card" />
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </JournalMotion>
  );
}
