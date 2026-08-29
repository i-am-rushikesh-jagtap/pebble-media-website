import Image from "next/image";
import Link from "next/link";
import { insights } from "@/data/insights";
import Button from "@/components/ui/Button";

export default function InsightsSection() {
  return (
    <section
      className="section-padding section-gap mx-auto max-w-[1600px]"
      aria-labelledby="insights-heading"
    >
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-pebble-stone">
            Insights
          </p>
          <h2
            id="insights-heading"
            className="display-text mt-4 text-[clamp(2rem,5vw,4rem)] font-bold text-pebble-cream"
          >
            THOUGHTS ON ATTENTION.
          </h2>
        </div>
        <Button href="/insights" variant="secondary">
          All Insights
        </Button>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {insights.map((article) => (
          <article key={article.slug} className="group">
            <Link href={`/insights/${article.slug}`} data-cursor="view">
              <div className="relative aspect-[3/2] overflow-hidden bg-pebble-charcoal-light">
                <Image
                  src={article.cover}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {article.placeholder && (
                  <span className="absolute top-4 left-4 rounded-full bg-pebble-charcoal/80 px-3 py-1 text-xs uppercase tracking-wider text-pebble-accent">
                    Coming Soon
                  </span>
                )}
              </div>
              <div className="mt-4">
                <span className="text-xs uppercase tracking-widest text-pebble-accent">
                  {article.category}
                </span>
                <h3 className="display-text mt-2 text-xl font-bold text-pebble-cream group-hover:text-pebble-accent transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm text-pebble-stone line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
