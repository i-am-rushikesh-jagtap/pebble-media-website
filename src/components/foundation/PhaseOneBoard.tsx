import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import AssetPlaceholder from "@/components/ui/AssetPlaceholder";
import { assets } from "@/lib/assets";
import { colors } from "@/styles/tokens";
import { brands } from "@/data/brands";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

const swatches = [
  { name: "Orange", value: colors.orange, on: colors.white },
  { name: "Cream", value: colors.cream, on: colors.black },
  { name: "Cream warm", value: colors.creamWarm, on: colors.black },
  { name: "Black", value: colors.black, on: colors.cream },
  { name: "White", value: colors.white, on: colors.black },
] as const;

const missingAssets = [
  assets.mascot.hero,
  assets.mascot.about,
  assets.mascot.services,
  assets.mascot.brands,
  assets.mascot.contact,
  assets.journal.mug,
].filter((asset) => !asset.ready);

export default function PhaseOneBoard() {
  return (
    <div className="bg-cream text-black">
      <section
        data-header-surface="orange"
        className="overflow-hidden bg-orange text-white"
      >
        <Container className="relative pb-14 pt-28 md:pb-16 md:pt-32">
          <p className="t-nav mb-6 text-white/80">Phase 1 · Foundation</p>
          <h1 className="t-hero max-w-[8ch]">
            We
            <br />
            Build
            <br />
            Brands
          </h1>
          <p className="t-lead mt-6 max-w-[28rem] text-white/90">
            A creative agency crafting bold ideas and digital experiences.
          </p>
          <p className="t-hand mt-8 rotate-[-4deg] origin-left text-white">
            Think outside the box
          </p>
        </Container>
      </section>

      <section className="section-gap">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <h2 className="t-section">About this build</h2>
            <p className="t-subhead mt-5">
              People fall in love with stories.
              <br />
              Not products.
            </p>
            <p className="t-body mt-5 max-w-[42ch] text-muted">
              Phase 1 establishes the Pebble palette, type, motion tokens and
              folder architecture. Homepage sections stay unimplemented until
              their assigned phase.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-5">
            {swatches.map((swatch) => (
              <div key={swatch.name} className="min-h-32 rounded-lg overflow-hidden border border-black/10">
                <div className="h-20" style={{ background: swatch.value }} />
                <div className="px-3 py-2 bg-white">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em]">
                    {swatch.name}
                  </p>
                  <p className="text-[0.75rem] text-muted">{swatch.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-[var(--section-y)]">
        <Container>
          <h2 className="t-section mb-8">System</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-card bg-cream-warm p-6">
              <h3 className="t-subhead mb-3">Buttons</h3>
              <div className="flex flex-wrap gap-3">
                <Button href="#main-content">Let&apos;s Talk</Button>
                <Button href="#main-content" variant="ghost-dark">
                  Explore Services
                </Button>
              </div>
              <div className="mt-4 rounded-card bg-orange p-4">
                <Button href="#main-content" variant="ghost-light">
                  Start a Project
                </Button>
              </div>
            </article>
            <article className="rounded-card bg-white/70 p-6">
              <h3 className="t-subhead mb-3">Content ready</h3>
              <p className="t-body text-muted">
                {services.length} services · {projects.length} vertical films ·{" "}
                {brands.length} confirmed brands without invented logos.
              </p>
            </article>
            <article className="rounded-card bg-black text-cream p-6">
              <h3 className="t-subhead mb-3">Next</h3>
              <p className="t-body text-cream/80">
                Phase 2: compact header, mobile menu and footer over this
                foundation.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="pb-[var(--section-y)]">
        <Container>
          <h2 className="t-section mb-3">Missing production assets</h2>
          <p className="t-body mb-8 max-w-[46ch] text-muted">
            Labeled slots only. The reference screenshot is not used as a
            website image, and the penguin is not drawn in CSS.
          </p>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {missingAssets.map((asset) => (
              <AssetPlaceholder key={asset.src} asset={asset} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
