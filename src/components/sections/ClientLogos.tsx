"use client";

import Link from "next/link";
import { useState } from "react";
import { clients } from "@/data/clients";
import { getProjectBySlug } from "@/data/projects";
import VideoReel from "@/components/portfolio/VideoReel";
import { cn } from "@/lib/utils";

export default function ClientLogos() {
  const [active, setActive] = useState(clients[0]?.slug ?? null);
  const activeClient = clients.find((c) => c.slug === active);
  const project = activeClient ? getProjectBySlug(activeClient.projectSlug) : undefined;

  return (
    <section
      className="section-padding section-gap-sm border-y border-pebble-border bg-pebble-dark-light/30"
      aria-labelledby="clients-heading"
    >
      <div className="container-site">
        <p className="text-eyebrow text-center text-pebble-stone lg:text-left">
          Client Proof
        </p>
        <h2
          id="clients-heading"
          className="display-text text-section-sub mt-2 text-center font-bold text-pebble-cream lg:text-left"
        >
          TRUSTED TO MAKE NOISE.
        </h2>

        <div
          className="mt-5 flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:mt-6 lg:justify-start"
          role="tablist"
          aria-label="Client showcase"
        >
          {clients.map((client) => (
            <button
              key={client.slug}
              type="button"
              role="tab"
              aria-selected={active === client.slug}
              onClick={() => setActive(client.slug)}
              className={cn(
                "touch-target display-text rounded-sm px-3 text-2xl font-bold transition-colors lg:text-3xl",
                active === client.slug
                  ? "text-pebble-orange"
                  : "text-pebble-cream/35 hover:text-pebble-cream"
              )}
            >
              {client.name}
            </button>
          ))}
        </div>

        {activeClient && project && (
          <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
            <div className="min-w-0 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-pebble-stone">
                <span className="text-eyebrow text-pebble-orange">{project.category}</span>
                <span>{project.year}</span>
              </div>
              <h3 className="display-text mt-2 text-2xl font-bold text-pebble-cream lg:text-3xl">
                {project.client}
              </h3>
              <p className="text-body mt-3 max-w-lg text-pebble-cream-muted">
                {project.excerpt}
              </p>
              <Link
                href={`/work/${activeClient.projectSlug}`}
                className="link-underline mt-4 inline-block text-eyebrow text-pebble-cream hover:text-pebble-orange"
                data-cursor="view"
              >
                View Case Study →
              </Link>
            </div>

            <div className="order-1 mx-auto w-full max-w-[220px] lg:order-2 lg:mx-0 lg:max-w-[260px]">
              <VideoReel
                src={activeClient.reel}
                label={activeClient.name}
                href={`/work/${activeClient.projectSlug}`}
                size="fill"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
