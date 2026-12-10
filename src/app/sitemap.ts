import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { getAllPublishedArticles } from "@/lib/journal/articles";
import { getArticleCanonicalUrl } from "@/lib/journal/seo";

/**
 * Homepage, the Journal and every PUBLISHED article. Drafts never reach
 * `getAllPublishedArticles()`, so they cannot appear here.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllPublishedArticles();
  const newest = articles.reduce(
    (latest, a) => (a.publishedAt > latest ? a.publishedAt : latest),
    "",
  );

  const entries: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: newest || "2026-11-01",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  if (articles.length > 0) {
    entries.push({
      url: `${siteConfig.url}/journal`,
      lastModified: newest,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  for (const article of articles) {
    entries.push({
      url: getArticleCanonicalUrl(article.slug),
      lastModified: article.publishedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
