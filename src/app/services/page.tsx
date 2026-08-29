import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ServicesExperience from "@/components/sections/ServicesExperience";
import ContactSection from "@/components/sections/ContactSection";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Creative strategy, performance marketing, content, production, campaigns, and experiences — one creative partner, many ways to grow.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title="ONE CREATIVE PARTNER. MANY WAYS TO GROW."
        description="Every capability connects into one creative system designed to create, connect, and convert."
      />
      <ServicesExperience showHeader={false} />

      <section className="section-padding container-site pb-12 sm:pb-16">
        <div className="grid gap-px border border-pebble-border bg-pebble-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="bg-pebble-dark p-6 transition-colors hover:bg-pebble-dark-light md:p-8"
            >
              <h2 className="display-text text-lg font-bold text-pebble-orange">
                {service.title}
              </h2>
              <p className="mt-3 text-sm text-pebble-cream-muted leading-relaxed">
                {service.description}
              </p>
              <ul className="mt-4 space-y-1.5">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="text-xs text-pebble-stone before:mr-2 before:text-pebble-orange before:content-['→']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <ContactSection compact />
    </>
  );
}
