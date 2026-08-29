"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";

interface HeroRippleProps {
  variant?: "desktop" | "tablet" | "mobile";
}

export default function HeroRipple({ variant = "desktop" }: HeroRippleProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant !== "desktop" || prefersReducedMotion() || !rootRef.current) return;
    registerGsap();

    const ctx = gsap.context(() => {
      gsap.to("[data-hero-orbit]", {
        rotation: 360,
        duration: 120,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });

      gsap.to("[data-hero-pulse]", {
        opacity: 0.35,
        scale: 1.04,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.6,
      });
    }, rootRef);

    return () => ctx.revert();
  }, [variant]);

  if (variant === "mobile") {
    return (
      <div
        className="relative mx-auto h-[100px] max-w-[220px] overflow-hidden opacity-90"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-[42%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pebble-orange" />
        <div className="ripple-ring absolute left-1/2 top-[42%] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-pebble-orange/25" />
        <div className="ripple-ring ripple-ring-delay-1 absolute left-1/2 top-[42%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-pebble-orange/15" />
        <p className="absolute bottom-0 left-0 right-0 text-center text-[10px] uppercase tracking-[0.18em] text-pebble-stone">
          Small idea. Big ripple.
        </p>
      </div>
    );
  }

  if (variant === "tablet") {
    return (
      <div
        className="relative ml-auto h-[200px] w-full max-w-[220px] overflow-hidden"
        aria-hidden="true"
      >
        <p className="pointer-events-none absolute left-0 top-[32%] z-[1] max-w-[9rem] select-none">
          <span className="display-text block font-bold leading-[0.88] text-pebble-cream/[0.028] text-[clamp(1.1rem,2.5vw,1.45rem)]">
            professional
          </span>
          <span className="display-text block font-bold leading-[0.88] text-pebble-cream/[0.028] text-[clamp(1.1rem,2.5vw,1.45rem)]">
            witchcraft
          </span>
        </p>
        <div className="absolute right-6 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-pebble-orange" />
        <div className="ripple-ring absolute right-6 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-pebble-orange/25" />
        <div className="ripple-ring ripple-ring-delay-1 absolute right-6 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-pebble-orange/15" />
        <p className="absolute bottom-2 right-0 max-w-[140px] text-right text-[10px] uppercase leading-relaxed tracking-[0.2em] text-pebble-stone">
          Small idea. Big ripple.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className="relative ml-auto h-[320px] w-full max-w-[420px] overflow-hidden lg:h-[360px]"
      aria-hidden="true"
    >
      {/* Technical grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(237,231,207,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(237,231,207,0.5) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Ghost phrase — blends behind ripple, same language as contact MOVE */}
      <p className="pointer-events-none absolute left-0 top-[36%] z-[1] max-w-[11.5rem] select-none sm:max-w-[13rem]">
        <span className="display-text block font-bold leading-[0.86] text-pebble-cream/[0.028] text-[clamp(1.35rem,2.1vw,2.1rem)]">
          professional
        </span>
        <span className="display-text block font-bold leading-[0.86] text-pebble-cream/[0.028] text-[clamp(1.35rem,2.1vw,2.1rem)]">
          witchcraft
        </span>
      </p>

      {/* Fine lines */}
      <div className="absolute left-0 top-[38%] h-px w-16 bg-gradient-to-r from-pebble-orange/50 to-transparent" />
      <div className="absolute right-0 top-[22%] h-px w-24 bg-gradient-to-l from-pebble-orange/30 to-transparent" />
      <div className="absolute bottom-[32%] left-[12%] h-12 w-px bg-gradient-to-b from-transparent via-pebble-border to-transparent" />

      {/* Orbit container */}
      <div
        data-hero-orbit
        className="absolute right-[18%] top-[44%] h-[220px] w-[220px] -translate-y-1/2"
      >
        <div
          data-hero-pulse
          className="ripple-ring absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-pebble-orange/35"
        />
        <div
          data-hero-pulse
          className="ripple-ring ripple-ring-delay-1 absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-pebble-orange/20"
        />
        <div
          data-hero-pulse
          className="ripple-ring ripple-ring-delay-2 absolute left-1/2 top-1/2 h-[10.5rem] w-[10.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pebble-orange/12"
        />
        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pebble-orange shadow-[0_0_24px_rgba(253,103,50,0.45)]" />
      </div>

      {/* Micro metadata */}
      <div className="absolute bottom-6 right-0 max-w-[200px] text-right">
        <p className="text-[9px] uppercase tracking-[0.22em] text-pebble-orange/80">
          Signal / Active
        </p>
        <p className="mt-1 text-[10px] uppercase leading-relaxed tracking-[0.2em] text-pebble-stone">
          Small idea.
          <br />
          Big ripple.
        </p>
      </div>

      <div className="absolute right-0 top-0 border border-pebble-border/40 px-2 py-1">
        <span className="display-text text-[10px] font-bold tracking-widest text-pebble-cream/50">
          01
        </span>
      </div>
    </div>
  );
}
