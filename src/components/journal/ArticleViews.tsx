import { journalCopy } from "@/data/journal";
import type { JournalArticleSummary } from "@/lib/journal/schema";
import {
  ArticleCover,
  ArticleMeta,
  ReadLink,
  TitleLink,
  type HeadingLevel,
} from "./ArticleParts";

/**
 * The two article treatments used by the Journal:
 *  - FeatureStory: the lead story, large cover plus headline and excerpt.
 *  - ArticleCard: compact preview. `brief` is the horizontal homepage
 *    version, `card` is the archive version.
 */

export function FeatureStory({
  article,
  variant,
  as: Heading = "h3",
  priority = false,
}: {
  article: JournalArticleSummary;
  variant: "home" | "page";
  as?: HeadingLevel;
  priority?: boolean;
}) {
  return (
    <article
      data-jm-group
      className={`pm-jl-article pm-jl-feature pm-jl-feature--${variant}`}
    >
      <div className="pm-jl-feature-media">
        <ArticleCover
          article={article}
          priority={priority}
          sizes={
            variant === "home"
              ? "(max-width: 1023px) 100vw, 56vw"
              : "(max-width: 1023px) 100vw, 64vw"
          }
        />
      </div>
      <div className="pm-jl-feature-body">
        <p data-jm-reveal className="pm-jl-flag">
          {journalCopy.featuredFlag}
        </p>
        <ArticleMeta article={article} />
        <Heading data-jm-reveal className="pm-jl-feature-title">
          {article.title}
        </Heading>
        <p data-jm-reveal className="pm-jl-excerpt">
          {article.excerpt}
        </p>
        <div data-jm-reveal className="pm-jl-read-row">
          <ReadLink article={article} />
        </div>
      </div>
    </article>
  );
}

export function ArticleCard({
  article,
  variant,
  as = "h3",
}: {
  article: JournalArticleSummary;
  variant: "brief" | "card";
  as?: HeadingLevel;
}) {
  return (
    <article
      data-jm-group
      className={`pm-jl-article pm-jl-card pm-jl-card--${variant}`}
    >
      <div className="pm-jl-card-media">
        <ArticleCover
          article={article}
          sizes={
            variant === "brief"
              ? "(max-width: 519px) 100vw, 160px"
              : "(max-width: 719px) 100vw, (max-width: 1439px) 46vw, 640px"
          }
        />
      </div>
      <div className="pm-jl-card-body">
        <ArticleMeta article={article} />
        <TitleLink article={article} as={as} />
        <p data-jm-reveal className="pm-jl-excerpt">
          {article.excerpt}
        </p>
      </div>
    </article>
  );
}
