import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { insights, getInsightBySlug } from "@/data/insights";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  return (
    <article>
      <header className="section-padding container-site pt-[calc(var(--nav-height)+1.25rem)] pb-8 sm:pt-[calc(var(--nav-height)+2rem)] sm:pb-10">
        <div className="mx-auto max-w-[720px]">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-pebble-stone sm:gap-3">
            <span className="uppercase tracking-widest text-pebble-orange">
              {article.category}
            </span>
            <span>{article.date}</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="display-text mt-4 text-[clamp(1.5rem,5vw,2.75rem)] font-bold leading-[0.98] text-pebble-cream">
            {article.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-pebble-cream-muted sm:mt-4 sm:text-base">
            {article.excerpt}
          </p>
          {article.placeholder && (
            <p className="mt-4 rounded border border-pebble-orange/30 bg-pebble-orange/5 px-4 py-3 text-sm text-pebble-orange">
              Full article coming soon. This is a content placeholder.
            </p>
          )}
        </div>
      </header>

      <div className="section-padding container-site pb-12 sm:pb-16">
        <div className="mx-auto max-w-[720px] space-y-4">
          {article.content.map((paragraph, i) => (
            <p key={i} className="text-sm leading-relaxed text-pebble-cream-muted sm:text-base">
              {paragraph}
            </p>
          ))}
          <Link
            href="/insights"
            className="link-underline inline-block pt-4 text-[11px] uppercase tracking-widest text-pebble-stone"
          >
            ← Back to Insights
          </Link>
        </div>
      </div>
    </article>
  );
}
