export default function PhilosophySection() {
  return (
    <section
      className="section-padding section-gap-sm border-y border-pebble-border bg-pebble-dark-light/50"
      aria-labelledby="philosophy-heading"
    >
      <div className="container-site mx-auto max-w-[720px] text-center">
        <div
          className="relative mx-auto mb-5 flex h-10 w-10 items-center justify-center sm:mb-6 sm:h-12 sm:w-12"
          aria-hidden="true"
        >
          <span className="absolute h-1.5 w-1.5 rounded-full bg-pebble-orange" />
          <span className="absolute h-6 w-6 rounded-full border border-pebble-orange/25 sm:h-8 sm:w-8" />
        </div>
        <h2
          id="philosophy-heading"
          className="display-text text-[clamp(1.375rem,4.5vw,2.25rem)] font-bold text-pebble-cream"
        >
          ONE IDEA CAN CREATE A RIPPLE.
        </h2>
        <p className="mt-3 text-sm text-pebble-cream-muted sm:text-base">
          Small idea. Big ripple. That is Pebble Media.
        </p>
      </div>
    </section>
  );
}
