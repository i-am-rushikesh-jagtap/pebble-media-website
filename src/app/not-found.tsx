import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="bg-cream text-black">
      <Container className="flex min-h-[70vh] flex-col justify-center py-20">
        <p className="t-nav mb-4 uppercase tracking-[0.18em] text-orange-ink">404</p>
        <h1 className="t-display max-w-[10ch]">Page not found</h1>
        <p className="t-body mt-5 max-w-[36ch] text-muted">
          That route doesn&apos;t exist yet. Head home and start again.
        </p>
        <div className="mt-8">
          <Button href="/">Back home</Button>
        </div>
      </Container>
    </section>
  );
}
