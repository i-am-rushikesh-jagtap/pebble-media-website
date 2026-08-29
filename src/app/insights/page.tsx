import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { insights, insightCategories } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Thoughts on creative, marketing, performance, culture, branding, and production from Pebble Media.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="THOUGHTS ON ATTENTION."
        description="Perspectives on creative, culture, and growth. New articles coming soon."
      />

      <div className="section-padding container-site pb-8">
        <div className="flex flex-wrap gap-2">
          {insightCategories.map((cat) => (
            <span
              key={cat}
              className="rounded-full border border-pebble-border px-3 py-1 text-[11px] uppercase tracking-wider text-pebble-stone"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="section-padding container-site space-y-0 pb-12 sm:pb-16">
        {insights.map((article) => (
          <article
            key={article.slug}
            className="group border-t border-pebble-border py-8 first:border-t-0 md:py-10"
          >
            <Link href={`/insights/${article.slug}`} data-cursor="view">
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-pebble-stone">
                <span className="uppercase tracking-widest text-pebble-orange">
                  {article.category}
                </span>
                <span>{article.date}</span>
                {article.placeholder && (
                  <span className="rounded-full border border-pebble-orange/30 px-2 py-0.5 text-pebble-orange">
                    Coming Soon
                  </span>
                )}
              </div>
              <h2 className="display-text mt-3 text-xl font-bold text-pebble-cream transition-colors group-hover:text-pebble-orange md:text-2xl">
                {article.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-pebble-stone">
                {article.excerpt}
              </p>
              <span className="link-underline mt-4 inline-block text-[11px] uppercase tracking-widest text-pebble-cream-muted">
                Read →
              </span>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
