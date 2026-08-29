"use client";

import { useState, useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/animations";
import { services } from "@/data/services";
import { prefersReducedMotion } from "@/lib/utils";

export default function ServicesExperience({
  showHeader = true,
  compact = false,
}: {
  showHeader?: boolean;
  compact?: boolean;
}) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const activeService = services[active];

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current || !showHeader) return;
    registerGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-services-head]", {
        opacity: 0,
        y: 32,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
        },
      });

      gsap.from("[data-services-line]", {
        scaleX: 0,
        opacity: 0.5,
        duration: 0.9,
        ease: "power3.inOut",
        transformOrigin: "left center",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [showHeader]);

  useEffect(() => {
    if (prefersReducedMotion() || !contentRef.current) return;
    registerGsap();
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, x: 8 },
      { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }
    );
  }, [active]);

  return (
    <section
      ref={sectionRef}
      className={`section-padding container-site ${compact ? "section-gap-sm" : "section-gap"}`}
      aria-label={showHeader ? undefined : "Services capabilities"}
      aria-labelledby={showHeader ? "services-heading" : undefined}
    >
      {showHeader && (
        <div className="lg:max-w-3xl">
          <p data-services-head className="text-eyebrow text-pebble-stone">
            Capabilities
          </p>
          <h2
            id="services-heading"
            className="display-text text-section-title mt-2 font-bold leading-[1.02] text-pebble-cream"
          >
            <span data-services-head className="block">
              ONE CREATIVE PARTNER.
            </span>
            <span data-services-head className="block">
              MANY WAYS TO GROW.
            </span>
          </h2>
          <div
            data-services-line
            className="mt-4 h-px max-w-[min(100%,280px)] origin-left bg-gradient-to-r from-pebble-orange/70 via-pebble-orange/35 to-transparent sm:mt-5 lg:max-w-[320px]"
            aria-hidden="true"
          />
        </div>
      )}

      <div className={`${showHeader ? "mt-5 sm:mt-6 lg:mt-8" : "mt-0"} lg:grid lg:grid-cols-[minmax(220px,280px)_1fr] lg:gap-10`}>
        {/* Mobile/tablet: horizontal tabs */}
        <div className="tab-scroll-bleed overflow-x-clip lg:hidden">
          <div className="tab-scroll">
            {services.map((service, i) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActive(i)}
                className={`touch-target shrink-0 rounded-full border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-wide transition-all sm:px-4 sm:text-[11px] ${
                  active === i
                    ? "border-pebble-orange bg-pebble-orange text-pebble-white"
                    : "border-pebble-border text-pebble-cream-muted hover:border-pebble-cream"
                }`}
              >
                {service.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop: editorial numbered nav */}
        <nav
          className="hidden lg:block"
          aria-label="Capability navigation"
        >
          <ul className="divide-y divide-pebble-border border-y border-pebble-border">
            {services.map((service, i) => (
              <li key={service.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`flex w-full items-baseline gap-3 px-0 py-3.5 text-left transition-colors ${
                    active === i
                      ? "text-pebble-orange"
                      : "text-pebble-cream-muted hover:text-pebble-cream"
                  }`}
                >
                  <span className="text-[11px] tabular-nums tracking-widest text-pebble-stone">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium uppercase tracking-wide">
                    {service.shortTitle}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div
          ref={contentRef}
          key={activeService.id}
          className="mt-5 border border-pebble-border bg-pebble-dark-light/20 p-5 sm:mt-6 sm:p-6 lg:mt-0 lg:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-eyebrow text-pebble-orange">
                {String(active + 1).padStart(2, "0")} — Capability
              </p>
              <h3 className="display-text mt-2 text-[clamp(1.375rem,2.5vw,2rem)] font-bold text-pebble-cream">
                {activeService.title}
              </h3>
              <p className="text-body mt-3 text-pebble-cream-muted lg:mt-4">
                {activeService.description}
              </p>
            </div>
            <span
              className="display-text hidden shrink-0 text-5xl font-bold text-pebble-orange/[0.08] lg:block"
              aria-hidden="true"
            >
              {String(active + 1).padStart(2, "0")}
            </span>
          </div>

          <ul className="mt-5 grid gap-0 border-t border-pebble-border/60 pt-4 sm:grid-cols-2 sm:gap-x-6 lg:mt-6">
            {activeService.items.map((item, i) => (
              <li
                key={item}
                className={`py-2.5 text-pebble-cream lg:text-[1.0625rem] ${
                  i < activeService.items.length - 1 ? "sm:border-b-0" : ""
                } before:mr-2 before:text-pebble-orange before:content-['→']`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
