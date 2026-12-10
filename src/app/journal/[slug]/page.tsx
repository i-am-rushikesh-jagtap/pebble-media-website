import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleHeader from "@/components/article/ArticleHeader";
import {
  ArticleClosing,
  ArticleCta,
  ArticlePager,
  RelatedArticles,
} from "@/components/article/ArticleEnding";
import { articleComponents } from "@/components/article/mdx-components";
import JournalMotion from "@/components/journal/JournalMotion";
import {
  getAllPublishedArticles,
  getArticleBySlug,
  getPublishedArticleSlugs,
} from "@/lib/journal/articles";
import { renderArticleContent } from "@/lib/journal/mdx";
import { JOURNAL_MISSING_SLUG } from "@/lib/journal/schema";
import { selectAdjacentArticles, selectRelatedArticles } from "@/lib/journal/present";
import { getArticleJsonLd, getArticleMetadata, serializeJsonLd } from "@/lib/journal/seo";
import "@/components/journal/journal.css";
import "@/components/article/article.css";

/**
 * /journal/[slug]
 *
 * Only PUBLISHED articles exist here. `generateStaticParams` lists them, so
 * each is prerendered at build time; any other slug (unknown, malformed or a
 * draft) calls `notFound()` before anything is streamed, which gives a real
 * HTTP 404 rather than a "soft" 200 page.
 */

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  // The missing-article placeholder is prerendered too: `notFound()` runs at
  // build time, so it is stored as a static 404 response. `src/proxy.ts`
  // rewrites every unknown slug to it (see there for why this is needed with
  // `cacheComponents`). It also keeps the list non-empty, which
  // `cacheComponents` requires, even when every article is a draft.
  return [...getPublishedArticleSlugs(), JOURNAL_MISSING_SLUG].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article not found", robots: { index: false } };
  return getArticleMetadata(article);
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const all = getAllPublishedArticles();
  const related = selectRelatedArticles(all, article.slug, 2);
  const { previous, next } = selectAdjacentArticles(all, article.slug);
  const body = await renderArticleContent(article.content, articleComponents);

  return (
    <div className="pm-ar">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(getArticleJsonLd(article)) }}
      />
      <JournalMotion className="pm-ar-motion">
        <article className="pm-ar-stage">
          <ArticleHeader article={article} />
          <div className="pm-ar-body">{body}</div>
          <ArticleClosing article={article} />
        </article>
        <div className="pm-ar-more">
          <ArticlePager previous={previous} next={next} />
          <RelatedArticles articles={related} />
        </div>
        <ArticleCta />
      </JournalMotion>
    </div>
  );
}
