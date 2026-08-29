"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";

export default function HeroBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;
    registerGsap();

    const ctx = gsap.context(() => {
      gsap.to("[data-hero-glow-primary]", {
        scale: 1.12,
        opacity: 0.85,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to("[data-hero-glow-secondary]", {
        x: 24,
        y: -16,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Depth base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#121212] via-pebble-dark to-[#0f0f0f]" />

      {/* Full-hero editorial grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(237,231,207,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(237,231,207,0.45) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 62% 38%, black 20%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 62% 38%, black 20%, transparent 72%)",
        }}
      />

      {/* Primary orange bloom — ripple side */}
      <div
        data-hero-glow-primary
        className="absolute -right-[8%] top-[2%] h-[min(560px,72vh)] w-[min(560px,58vw)] rounded-full bg-[radial-gradient(circle,rgba(253,103,50,0.34)_0%,rgba(253,103,50,0.12)_42%,transparent_72%)] blur-2xl md:top-[0%] lg:-right-[4%] lg:top-[-2%]"
      />

      {/* Warm secondary pool — lower right */}
      <div
        data-hero-glow-secondary
        className="absolute bottom-[8%] right-[12%] h-[min(280px,36vh)] w-[min(280px,32vw)] rounded-full bg-[radial-gradient(circle,rgba(253,103,50,0.16)_0%,transparent_70%)] blur-3xl lg:bottom-[12%] lg:right-[18%]"
      />

      {/* Soft lift behind headline column */}
      <div className="absolute left-0 top-[18%] h-[min(320px,45vh)] w-[min(420px,55vw)] rounded-full bg-[radial-gradient(circle,rgba(237,231,207,0.045)_0%,transparent_68%)] blur-2xl lg:left-[4%] lg:top-[22%]" />

      {/* Diagonal light wash */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "linear-gradient(128deg, transparent 36%, rgba(253,103,50,0.04) 52%, transparent 68%)",
        }}
      />

      {/* Edge vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,transparent_0%,rgba(0,0,0,0.55)_100%)]" />

      {/* Top blend under nav */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-pebble-dark via-pebble-dark/80 to-transparent" />

      {/* Bottom fade into next section */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-pebble-dark via-pebble-dark/90 to-transparent" />

      {/* Editorial accent lines */}
      <div className="absolute left-[var(--section-x)] top-[38%] hidden h-px w-[min(18vw,240px)] bg-gradient-to-r from-pebble-orange/50 via-pebble-orange/20 to-transparent md:block" />
      <div className="absolute right-[var(--section-x)] top-[28%] hidden h-px w-[min(14vw,180px)] bg-gradient-to-l from-pebble-orange/25 to-transparent lg:block" />
      <div className="absolute bottom-[22%] left-[42%] hidden h-[min(120px,16vh)] w-px bg-gradient-to-b from-transparent via-pebble-cream/10 to-transparent lg:block" />
    </div>
  );
}
