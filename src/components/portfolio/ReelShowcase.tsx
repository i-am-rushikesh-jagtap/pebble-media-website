import Link from "next/link";
import ReelAceCard from "@/components/portfolio/ReelAceCard";
import Button from "@/components/ui/Button";
import { getFeaturedReels, reels } from "@/data/reels";
import { cn } from "@/lib/utils";

interface ReelShowcaseProps {
  featuredOnly?: boolean;
  showHeader?: boolean;
  compact?: boolean;
}

export default function ReelShowcase({
  featuredOnly = true,
  showHeader = true,
  compact = false,
}: ReelShowcaseProps) {
  const items = featuredOnly ? getFeaturedReels() : reels;

  return (
    <section
      className={cn(
        "section-padding container-site relative",
        compact ? "section-gap-sm" : "section-gap"
      )}
      aria-labelledby={showHeader ? "work-heading" : undefined}
    >
      {showHeader && (
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between lg:mb-12">
          <div className="min-w-0 lg:max-w-xl">
            <p className="text-eyebrow text-pebble-stone">Selected Work</p>
            <h2
              id="work-heading"
              className="display-text text-section-title mt-2 font-bold text-pebble-cream"
            >
              WORK THAT MOVES.
            </h2>
            <p className="text-body mt-2 max-w-md text-pebble-cream-muted">
              Ideas are nice. Impact is better.
            </p>
          </div>
          <Button
            href="/work"
            variant="secondary"
            className="w-full shrink-0 sm:w-auto md:self-auto"
          >
            View All Work
          </Button>
        </div>
      )}

      <div className="grid grid-cols-2 justify-items-center gap-x-4 gap-y-8 [perspective:1200px] sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:gap-x-8">
        {items.map((reel, index) => (
          <ReelAceCard key={reel.id} reel={reel} index={index} />
        ))}
      </div>

      {featuredOnly && (
        <p className="mt-8 text-center text-xs text-pebble-stone sm:mt-10 lg:mt-12 lg:text-sm">
          Vertical creative, native to how people actually watch.{" "}
          <Link href="/work" className="link-underline text-pebble-cream">
            See full portfolio →
          </Link>
        </p>
      )}
    </section>
  );
}
