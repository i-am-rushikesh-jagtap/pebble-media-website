import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { journalCopy } from "@/data/journal";
import { formatArticleDate, formatReadingTime } from "@/lib/journal/present";
import type { JournalArticleSummary } from "@/lib/journal/schema";

/** Building blocks shared by every Journal article preview. */

export type HeadingLevel = "h2" | "h3";

/** Category, publication date and calculated reading time. */
export function ArticleMeta({ article }: { article: JournalArticleSummary }) {
  return (
    <p data-jm-reveal className="pm-jl-meta">
      <span className="pm-jl-cat">{article.category}</span>
      <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
      <span>{formatReadingTime(article.readingTime)}</span>
    </p>
  );
}

/** Cover in a fixed-ratio frame. The frame (not the image) sets the shape. */
export function ArticleCover({
  article,
  sizes,
  priority = false,
}: {
  article: JournalArticleSummary;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <span data-jm-media className="pm-jl-frame">
      <span data-jm-media-inner className="pm-jl-frame-inner">
        <Image
          src={article.coverImage}
          alt={article.coverAlt}
          fill
          sizes={sizes}
          quality={75}
          // The optimiser refuses SVG; vector covers are served as-is.
          unoptimized={article.coverImage.toLowerCase().endsWith(".svg")}
          priority={priority}
          className="pm-jl-img"
        />
      </span>
    </span>
  );
}

/**
 * "READ ARTICLE" link. Its hit area is stretched over the whole preview
 * (the article element is `position: relative`), so image, title and text
 * all lead to the same place with a single tab stop.
 */
export function ReadLink({ article }: { article: JournalArticleSummary }) {
  return (
    <Link href={article.href} className="pm-jl-read">
      <span className="pm-jl-read-label">{journalCopy.readArticle}</span>
      <ArrowRight aria-hidden className="pm-jl-read-arrow" />
      <span className="sr-only">: {article.title}</span>
    </Link>
  );
}

/** Title that is itself the stretched link (compact previews). */
export function TitleLink({
  article,
  as: Heading = "h3",
}: {
  article: JournalArticleSummary;
  as?: HeadingLevel;
}) {
  return (
    <Heading data-jm-reveal className="pm-jl-title">
      <Link href={article.href} className="pm-jl-title-link">
        {article.title}
      </Link>
    </Heading>
  );
}
