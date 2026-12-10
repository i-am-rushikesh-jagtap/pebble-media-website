import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ArticleCover, ArticleMeta } from "@/components/journal/ArticleParts";
import { categoryHref } from "@/lib/journal/present";
import type { JournalArticleSummary } from "@/lib/journal/schema";

/**
 * Article opening: breadcrumb, meta line, headline, standfirst, byline and
 * the cover. Rendered fully visible on the server; `JournalMotion` only
 * animates it after hydration.
 */
export default function ArticleHeader({ article }: { article: JournalArticleSummary }) {
  return (
    <header data-jm-group className="pm-ar-head">
      <nav aria-label="Breadcrumb" className="pm-ar-crumbs">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <ChevronRight aria-hidden className="pm-ar-crumb-sep" />
            <Link href="/journal">Journal</Link>
          </li>
          <li>
            <ChevronRight aria-hidden className="pm-ar-crumb-sep" />
            <Link href={categoryHref(article.category)}>{article.category}</Link>
          </li>
        </ol>
      </nav>

      <div className="pm-ar-head-text">
        <ArticleMeta article={article} />
        <h1 className="pm-ar-title t-display">
          <span className="pm-ar-title-mask">
            <span data-jm-line className="pm-ar-title-inner">
              {article.title}
            </span>
          </span>
        </h1>
        <div className="pm-ar-standfirst-row">
          <p data-jm-reveal className="pm-ar-standfirst">
            {article.excerpt}
          </p>
          <p data-jm-reveal className="pm-ar-byline">
            <span className="pm-ar-byline-label">Written by</span>
            <span className="pm-ar-byline-name">{article.author}</span>
          </p>
        </div>
      </div>

      <div className="pm-ar-cover">
        <ArticleCover
          article={article}
          priority
          sizes="(max-width: 1439px) 100vw, 1440px"
        />
      </div>
    </header>
  );
}
