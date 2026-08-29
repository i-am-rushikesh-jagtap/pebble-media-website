"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/animations";
import { siteConfig } from "@/data/site";
import Button from "@/components/ui/Button";
import HeroRipple from "@/components/hero/HeroRipple";
import HeroBackground from "@/components/hero/HeroBackground";
import { prefersReducedMotion } from "@/lib/utils";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion() || window.innerWidth < 768 || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-animate]", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        delay: 0.8,
      });

      gsap.to("[data-hero-line]", {
        scaleX: 1,
        duration: 0.75,
        ease: "power3.inOut",
        delay: 1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pb-8 pt-[calc(var(--nav-height)+1rem)] sm:pb-10 sm:pt-[calc(var(--nav-height)+1.25rem)] md:pb-12 md:pt-[calc(var(--nav-height)+1.75rem)] lg:pb-14 lg:pt-[calc(var(--nav-height)+2rem)]"
      aria-label="Hero"
    >
      <HeroBackground />

      <div className="section-padding container-site relative z-10">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(160px,220px)] md:items-end md:gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-12">
          <div className="min-w-0 lg:max-w-[680px]">
            <p
              data-hero-animate
              className="text-eyebrow mb-3 text-pebble-orange lg:mb-4"
            >
              {siteConfig.tagline}
            </p>

            <h1
              data-hero-animate
              className="display-text text-hero max-w-[12ch] font-bold text-pebble-cream sm:max-w-[13ch]"
            >
              <span className="block">WE MAKE</span>
              <span className="block">BRANDS</span>
              <span className="block md:hidden">HARD TO</span>
              <span className="block md:hidden">IGNORE.</span>
              <span className="hidden md:block lg:hidden">HARD TO</span>
              <span className="hidden md:block lg:hidden">IGNORE.</span>
              <span className="hidden lg:block">HARD TO</span>
              <span className="hidden lg:block">IGNORE.</span>
            </h1>

            <div
              data-hero-line
              className="my-4 h-px max-w-[220px] origin-left scale-x-0 bg-pebble-orange/60 sm:my-5 sm:max-w-[260px] lg:my-5 lg:max-w-[300px]"
            />

            <p
              data-hero-animate
              className="text-body max-w-[34ch] text-pebble-cream-muted sm:max-w-md lg:max-w-[42ch]"
            >
              Creative strategy, performance marketing, and storytelling for
              brands that want movement — not just impressions.
            </p>

            <div
              data-hero-animate
              className="mt-5 flex w-full flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap lg:mt-7"
            >
              <Button href="/contact" className="w-full sm:w-auto">
                {siteConfig.primaryCta}
              </Button>
              <Button href="/work" variant="secondary" className="w-full sm:w-auto">
                {siteConfig.secondaryCta}
              </Button>
            </div>

            <div
              data-hero-animate
              className="mt-5 grid grid-cols-3 gap-3 border-t border-pebble-border pt-4 sm:mt-6 sm:gap-5 sm:pt-5 lg:mt-6 lg:max-w-md"
            >
              {siteConfig.stats.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <p className="display-text text-stat font-bold text-pebble-orange">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-pebble-stone sm:mt-1 lg:text-[11px] lg:tracking-[0.16em]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden min-w-0 md:block lg:hidden">
            <HeroRipple variant="tablet" />
          </div>

          <div className="hidden min-w-0 self-end lg:block">
            <HeroRipple variant="desktop" />
          </div>
        </div>

        <div className="mt-4 overflow-hidden md:hidden">
          <HeroRipple variant="mobile" />
        </div>
      </div>
    </section>
  );
}
