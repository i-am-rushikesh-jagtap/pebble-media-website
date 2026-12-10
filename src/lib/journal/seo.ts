import type { Metadata } from "next";
import { openGraphDefaults, siteConfig } from "@/data/site";
import { journalArticlePath, type JournalArticleSummary } from "./schema";

/** Canonical absolute URL for an article. */
export function getArticleCanonicalUrl(slug: string): string {
  return `${siteConfig.url}${journalArticlePath(slug)}`;
}

/**
 * schema.org structured data for an article page: an `Article` plus the
 * breadcrumb trail shown on the page. URLs come from `siteConfig.url`.
 */
export function getArticleJsonLd(article: JournalArticleSummary) {
  const url = getArticleCanonicalUrl(article.slug);
  const published = new Date(article.publishedAt).toISOString();
  const organization = {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        headline: article.title,
        description: article.excerpt,
        image: [`${siteConfig.url}${article.coverImage}`],
        datePublished: published,
        dateModified: published,
        articleSection: article.category,
        inLanguage: "en",
        author: { ...organization, name: article.author },
        publisher: organization,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Journal", item: `${siteConfig.url}/journal` },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };
}

/** JSON for a `<script type="application/ld+json">`, safe to inline in HTML. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Metadata for a single article page, for use in `generateMetadata()`.
 * The root layout supplies `metadataBase` and the `%s | Pebble Media` title
 * template, so only the article-specific values are set here.
 */
export function getArticleMetadata(article: JournalArticleSummary): Metadata {
  const path = journalArticlePath(article.slug);
  const images = [{ url: article.coverImage, alt: article.coverAlt }];

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: path },
    openGraph: {
      ...openGraphDefaults,
      type: "article",
      url: path,
      title: article.title,
      description: article.excerpt,
      images,
      publishedTime: new Date(article.publishedAt).toISOString(),
      authors: [article.author],
      section: article.category,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.coverImage],
    },
  };
}
