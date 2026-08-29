"use client";

import Image from "next/image";
import { useState } from "react";
import { industries } from "@/data/industries";

export default function IndustriesSection() {
  const [active, setActive] = useState(industries[0]);

  return (
    <section
      className="relative overflow-hidden section-gap"
      aria-labelledby="industries-heading"
    >
      <div className="section-padding mx-auto max-w-[1600px]">
        <h2
          id="industries-heading"
          className="display-text max-w-4xl text-[clamp(2rem,5vw,4rem)] font-bold text-pebble-cream"
        >
          WE DON&apos;T BELIEVE IN ONE-SIZE-FITS-ALL CREATIVE.
        </h2>
      </div>

      <div className="mt-12 grid lg:grid-cols-2">
        <div className="section-padding flex flex-col gap-2 py-8 lg:py-16">
          {industries.map((industry) => (
            <button
              key={industry.id}
              type="button"
              onMouseEnter={() => setActive(industry)}
              onFocus={() => setActive(industry)}
              className={`display-text text-left text-[clamp(1.5rem,4vw,3.5rem)] font-bold transition-all duration-400 ${
                active.id === industry.id
                  ? "text-pebble-accent translate-x-4"
                  : "text-pebble-cream/30 hover:text-pebble-cream/60"
              }`}
              data-cursor="explore"
            >
              {industry.name.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="relative min-h-[400px] lg:min-h-[600px]">
          <Image
            key={active.id}
            src={active.image}
            alt={`${active.name} industry visual`}
            fill
            className="object-cover transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-pebble-charcoal via-transparent to-transparent lg:from-pebble-charcoal/80" />
          <div className="absolute bottom-8 left-8 section-padding lg:left-16">
            <p className="text-xs uppercase tracking-[0.3em] text-pebble-accent">
              Industry Focus
            </p>
            <p className="display-text mt-2 text-4xl font-bold text-pebble-cream">
              {active.name}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
