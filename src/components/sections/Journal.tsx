import Button from "@/components/ui/Button";
import { ArticleCard, FeatureStory } from "@/components/journal/ArticleViews";
import JournalEmpty from "@/components/journal/JournalEmpty";
import JournalIntro from "@/components/journal/JournalIntro";
import JournalMotion from "@/components/journal/JournalMotion";
import { journalCopy } from "@/data/journal";
import {
  getAllPublishedArticles,
  getFeaturedArticle,
} from "@/lib/journal/articles";
import { selectHomepageArticles } from "@/lib/journal/present";
import "@/components/journal/journal.css";

/**
 * Homepage Journal section (04 / THE JOURNAL).
 *
 * Reads only published articles through the Phase 8A API. With none
 * published it renders the editorial empty state, never draft content.
 */
export default function Journal() {
  const { lead, supporting } = selectHomepageArticles(
    getAllPublishedArticles(),
    getFeaturedArticle(),
  );

  return (
    <JournalMotion
      as="section"
      id="journal"
      className="pm-journal"
      aria-labelledby="journal-heading"
    >
      <div className="pm-jl-stage">
        <JournalIntro variant="home" headingId="journal-heading" />

        {lead ? (
          <div className="pm-jh-body">
            <FeatureStory article={lead} variant="home" />

            {supporting.length > 0 ? (
              <ul
                role="list"
                className="pm-jh-side"
                data-count={supporting.length}
              >
                {supporting.map((article) => (
                  <li key={article.slug}>
                    <ArticleCard article={article} variant="brief" />
                  </li>
                ))}
              </ul>
            ) : null}

            <div data-jm-group className="pm-jh-cta">
              <div data-jm-reveal>
                <Button href="/journal" className="uppercase">
                  {journalCopy.homeCta}
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="pm-jh-body pm-jh-body--empty">
            <JournalEmpty variant="home" />
          </div>
        )}
      </div>
    </JournalMotion>
  );
}
