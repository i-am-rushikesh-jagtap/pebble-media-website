import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="section-padding container-site flex min-h-[60vh] flex-col items-center justify-center py-16 text-center sm:min-h-[65vh]">
      <p className="text-[11px] uppercase tracking-[0.24em] text-pebble-stone">404</p>
      <h1 className="display-text mt-3 text-[clamp(2rem,10vw,4.5rem)] font-bold text-pebble-cream">
        LOST IN THE RIPPLE.
      </h1>
      <p className="mt-3 max-w-sm text-sm text-pebble-cream-muted sm:text-base">
        The page you&apos;re looking for doesn&apos;t exist — but great ideas do.
      </p>
      <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button href="/" className="w-full sm:w-auto">
          Back Home
        </Button>
        <Button href="/work" variant="secondary" className="w-full sm:w-auto">
          View Our Work
        </Button>
      </div>
    </section>
  );
}
