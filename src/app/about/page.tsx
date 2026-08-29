import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import AboutPhilosophy from "@/components/sections/AboutPhilosophy";
import PhilosophySection from "@/components/sections/PhilosophySection";
import ContactSection from "@/components/sections/ContactSection";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Pebble Media is a creative growth partner helping brands earn attention and turn it into action.",
};

const values = [
  {
    title: "Earned Attention",
    body: "We don't chase vanity metrics. We build ideas that people choose to engage with.",
  },
  {
    title: "Strategic Creativity",
    body: "Every visual, word, and frame exists for a reason — tied to brand, culture, and commercial goals.",
  },
  {
    title: "Commercial Intelligence",
    body: "Beautiful work that doesn't perform isn't creative. It's expensive decoration.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="CREATIVE GROWTH, BY DESIGN."
        description={`${siteConfig.philosophy} ${siteConfig.supportingIdea}`}
      />

      <section className="section-padding container-site pb-8 sm:pb-10">
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {values.map((v) => (
            <article key={v.title} className="min-w-0 border-t border-pebble-border pt-4">
              <h2 className="display-text text-lg font-bold text-pebble-orange sm:text-xl">
                {v.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-pebble-cream-muted sm:mt-3">
                {v.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <AboutPhilosophy />
      <PhilosophySection />
      <ContactSection compact />
    </>
  );
}
