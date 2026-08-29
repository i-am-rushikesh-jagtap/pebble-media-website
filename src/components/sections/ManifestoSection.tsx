import { siteConfig } from "@/data/site";

export default function ManifestoSection() {
  return (
    <section
      className="section-padding relative overflow-hidden border-y border-pebble-border"
      aria-label="Brand manifesto"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(237,231,207,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(237,231,207,0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container-site relative">
        <p className="text-eyebrow text-pebble-orange">Manifesto</p>
        <blockquote className="display-text mt-4 max-w-[14ch] text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold leading-[0.92] text-pebble-cream lg:mt-6 lg:max-w-none lg:text-[clamp(2.75rem,4.8vw,5rem)]">
          <span className="block">ATTENTION</span>
          <span className="block">IS EARNED.</span>
          <span className="mt-3 block text-[0.55em] leading-[1.05] text-pebble-cream-muted">
            NOT ASKED FOR.
          </span>
        </blockquote>
        <p className="text-body mt-5 max-w-md text-pebble-stone lg:mt-6 lg:max-w-lg">
          {siteConfig.supportingIdea} {siteConfig.philosophy}
        </p>
        <div className="mt-6 flex items-center gap-4 lg:mt-8">
          <span className="h-px w-12 bg-pebble-orange/60" aria-hidden="true" />
          <span className="text-eyebrow text-pebble-stone">Pebble Media</span>
        </div>
      </div>
    </section>
  );
}
