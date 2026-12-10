import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { ArticleCard } from "@/components/journal/ArticleViews";
import { categoryHref } from "@/lib/journal/present";
import type { JournalArticleSummary } from "@/lib/journal/schema";

/** Closing row: back to the Journal, and the article's category. */
export function ArticleClosing({ article }: { article: JournalArticleSummary }) {
  return (
    <div data-jm-group className="pm-ar-closing">
      <div className="pm-jl-rule" aria-hidden="true">
        <span data-jm-rule className="pm-jl-rule-line" />
        <span data-jm-dot className="pm-jl-rule-dot" />
      </div>
      <div data-jm-reveal className="pm-ar-closing-row">
        <Link href="/journal" className="pm-ar-back">
          <ArrowLeft aria-hidden className="pm-ar-back-arrow" />
          <span>Back to Journal</span>
        </Link>
        <p className="pm-ar-filed">
          <span>Filed under</span>
          <Link href={categoryHref(article.category)}>{article.category}</Link>
        </p>
      </div>
    </div>
  );
}

/** Previous / next article. Renders nothing when there is no neighbour. */
export function ArticlePager({
  previous,
  next,
}: {
  previous: JournalArticleSummary | null;
  next: JournalArticleSummary | null;
}) {
  if (!previous && !next) return null;
  return (
    <nav
      data-jm-group
      aria-label="More articles"
      className="pm-ar-pager"
      data-count={previous && next ? 2 : 1}
    >
      {previous ? (
        <Link
          data-jm-reveal
          href={previous.href}
          rel="prev"
          className="pm-ar-pager-link pm-ar-pager-link--prev"
        >
          <span className="pm-ar-pager-label">
            <ArrowLeft aria-hidden className="pm-ar-pager-arrow" />
            Previous article
          </span>
          <span className="pm-ar-pager-title">{previous.title}</span>
        </Link>
      ) : null}
      {next ? (
        <Link
          data-jm-reveal
          href={next.href}
          rel="next"
          className="pm-ar-pager-link pm-ar-pager-link--next"
        >
          <span className="pm-ar-pager-label">
            Next article
            <ArrowRight aria-hidden className="pm-ar-pager-arrow" />
          </span>
          <span className="pm-ar-pager-title">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}

/** "Keep reading": real articles only, never placeholders. */
export function RelatedArticles({ articles }: { articles: JournalArticleSummary[] }) {
  if (articles.length === 0) return null;
  return (
    <section aria-labelledby="related-heading" className="pm-ar-related">
      <div data-jm-group className="pm-ar-related-head">
        <p data-jm-reveal className="pm-ar-kicker">
          <span aria-hidden="true">/</span> More from the Journal
        </p>
        <h2 id="related-heading" className="pm-ar-related-title t-display">
          <span className="pm-ar-title-mask">
            <span data-jm-line className="pm-ar-title-inner">
              Keep reading
            </span>
          </span>
        </h2>
      </div>
      <ul className="pm-ar-related-grid" data-count={articles.length}>
        {articles.map((article) => (
          <li key={article.slug}>
            <ArticleCard article={article} variant="card" as="h3" />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Closing call to action. The link goes to the homepage contact section. */
export function ArticleCta() {
  return (
    <section aria-labelledby="article-cta-heading" className="pm-ar-cta">
      <div data-jm-group className="pm-ar-cta-stage">
        <span aria-hidden="true" className="pm-ar-cta-pebble pm-ar-cta-pebble--a" />
        <span aria-hidden="true" className="pm-ar-cta-pebble pm-ar-cta-pebble--b" />
        <div className="pm-ar-cta-copy">
          <h2 id="article-cta-heading" className="pm-ar-cta-title t-display">
            <span className="pm-ar-title-mask">
              <span data-jm-line className="pm-ar-title-inner">
                Have a brand
              </span>
            </span>{" "}
            <span className="pm-ar-title-mask">
              <span data-jm-line className="pm-ar-title-inner pm-ar-cta-accent">
                to grow?
              </span>
            </span>
          </h2>
          <p data-jm-reveal className="pm-ar-cta-text">
            Let&apos;s turn your next idea into something that makes an impact.
          </p>
        </div>
        <div data-jm-reveal className="pm-ar-cta-action">
          <Button href="/#contact" variant="solid-orange" className="pm-ar-cta-button">
            START A PROJECT
          </Button>
        </div>
      </div>
    </section>
  );
}
