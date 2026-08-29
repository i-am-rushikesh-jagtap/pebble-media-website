import Button from "@/components/ui/Button";

const beliefs = [
  "Attention is earned.",
  "Creativity without strategy is decoration.",
  "Strategy without creativity is invisible.",
];

export default function AboutPhilosophy() {
  return (
    <section
      className="section-padding section-gap-sm container-site"
      aria-labelledby="about-heading"
    >
      <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:items-start">
        <div className="min-w-0">
          <p className="text-eyebrow text-pebble-stone">About Pebble</p>
          <h2
            id="about-heading"
            className="display-text text-section-title mt-2 max-w-[14ch] font-bold text-pebble-cream lg:mt-3"
          >
            One idea can create a ripple.
          </h2>
          <p className="text-body mt-3 text-pebble-cream-muted lg:mt-4">
            Pebble is a creative growth partner. We help brands move from
            attention to action — through strategy, content, performance, and
            production that work as one system.
          </p>
          <p className="text-body mt-2 text-pebble-cream-muted lg:mt-3">
            Create the idea. Connect with culture. Convert attention into
            growth. That is how we work.
          </p>
          <div className="mt-4 lg:mt-5">
            <Button href="/about" variant="secondary" className="w-full sm:w-auto">
              Our Story
            </Button>
          </div>
        </div>

        <ul className="min-w-0 divide-y divide-pebble-border border border-pebble-border bg-pebble-dark-light/20 lg:mt-2">
          {beliefs.map((belief, i) => (
            <li
              key={belief}
              className="px-4 py-4 text-pebble-cream sm:px-5 sm:py-5 lg:text-[1.0625rem]"
            >
              <span className="mr-2 text-pebble-orange/70">{String(i + 1).padStart(2, "0")}</span>
              {belief}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
