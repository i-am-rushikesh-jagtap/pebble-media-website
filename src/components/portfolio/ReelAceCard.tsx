"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import VideoReel from "@/components/portfolio/VideoReel";
import { gsap, registerGsap } from "@/lib/animations";
import type { Reel } from "@/data/reels";
import { cn, prefersReducedMotion } from "@/lib/utils";

function AceCorner({ rank, className }: { rank: string; className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute z-10 flex flex-col items-center leading-none text-pebble-dark transition-transform duration-500 group-hover:scale-110",
        className
      )}
      aria-hidden="true"
    >
      <span className="display-text text-[10px] font-bold tracking-tight sm:text-[11px]">
        {rank}
      </span>
      <span className="mt-0.5 block h-0 w-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-pebble-orange transition-colors duration-300 group-hover:border-b-pebble-orange-dim sm:border-x-[5px] sm:border-b-[8px]" />
    </div>
  );
}

export default function ReelAceCard({ reel, index }: { reel: Reel; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const cardRef = useRef<HTMLElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    registerGsap();

    if (prefersReducedMotion()) {
      gsap.set(card, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(card, { opacity: 0, y: 36 });

    const tween = gsap.to(card, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      delay: index * 0.07,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 88%",
        toggleActions: "play none none reverse",
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [index]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) return;

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(card, {
      rotateY: x * 10,
      rotateX: -y * 10,
      y: -6,
      duration: 0.45,
      ease: "power2.out",
      transformPerspective: 900,
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) return;

    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.65,
      ease: "power3.out",
    });
  };

  const handleMouseEnter = () => {
    const shine = shineRef.current;
    if (!shine || prefersReducedMotion()) return;

    gsap.fromTo(
      shine,
      { xPercent: -120, opacity: 0.5 },
      { xPercent: 120, opacity: 0, duration: 0.75, ease: "power2.out" }
    );
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className="group relative w-full min-w-0 max-w-[300px] overflow-hidden rounded-[11px] border-2 border-pebble-dark/15 bg-gradient-to-br from-[#f4efe0] via-pebble-cream to-[#e3dcc6] p-3 will-change-transform shadow-[0_12px_40px_rgba(0,0,0,0.4),0_2px_0_rgba(255,255,255,0.5)_inset,inset_0_0_0_1px_rgba(255,255,255,0.45)] transition-[border-color,box-shadow] duration-500 hover:border-pebble-orange/35 hover:shadow-[0_22px_52px_rgba(0,0,0,0.48),0_0_0_1px_rgba(253,103,50,0.12),0_2px_0_rgba(255,255,255,0.55)_inset] sm:rounded-[12px] sm:p-3.5"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        ref={shineRef}
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-[7px] rounded-[7px] border border-pebble-dark/10 transition-colors duration-500 group-hover:border-pebble-dark/20 sm:inset-2 sm:rounded-[8px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-pebble-orange/[0.07] blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-60"
        aria-hidden="true"
      />

      <AceCorner rank={num} className="left-2.5 top-2.5 sm:left-3 sm:top-3" />
      <AceCorner
        rank={num}
        className="bottom-2.5 right-2.5 rotate-180 sm:bottom-3 sm:right-3"
      />

      <p
        className="pointer-events-none absolute left-1/2 top-[54%] z-0 -translate-x-1/2 -translate-y-1/2 select-none display-text text-[clamp(4.5rem,18vw,5.75rem)] font-bold leading-none text-pebble-dark/[0.045] transition-transform duration-700 group-hover:scale-105"
        aria-hidden="true"
      >
        A
      </p>

      <header className="relative z-10 mb-3 flex items-start justify-between gap-2 pt-4 lg:mb-3.5 lg:pt-5">
        <div className="min-w-0">
          <p className="text-eyebrow text-pebble-orange">{num}</p>
          <p className="display-text mt-0.5 text-sm font-bold uppercase tracking-wide text-pebble-dark lg:text-base">
            {reel.client}
          </p>
          <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-pebble-dark/55 lg:text-[11px]">
            {reel.category}
          </p>
        </div>
        {reel.projectSlug && (
          <span className="hidden shrink-0 text-[10px] uppercase tracking-widest text-pebble-dark/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:inline">
            View →
          </span>
        )}
      </header>

      <div className="relative z-10 overflow-hidden rounded-[6px] bg-pebble-dark p-1 ring-1 ring-pebble-dark/25 transition-shadow duration-500 group-hover:ring-pebble-orange/30 sm:rounded-[7px] sm:p-1.5">
        <VideoReel
          src={reel.src}
          poster={reel.poster}
          label={reel.client}
          category={reel.category}
          href={reel.projectSlug ? `/work/${reel.projectSlug}` : undefined}
          size="fill"
          showCta={Boolean(reel.projectSlug)}
          className="ring-0 transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    </article>
  );
}
