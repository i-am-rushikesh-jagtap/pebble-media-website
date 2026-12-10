"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import Button from "@/components/ui/Button";
import { assets } from "@/lib/assets";
import { gsap, registerGsap } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";
import { duration, ease } from "@/styles/tokens";
import { siteConfig } from "@/data/site";
import "./hero.css";

const HEADLINE = ["We", "Build", "Brands"] as const;

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const mascotEnterRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    registerGsap();
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll<HTMLElement>("[data-hero-line]");
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set(lines, { yPercent: 0 });
        gsap.set(
          [
            copyRef.current,
            ctaRef.current,
            scrollRef.current,
            noteRef.current,
            mascotEnterRef.current,
          ],
          { opacity: 1, x: 0, y: 0 }
        );
        return;
      }

      gsap.set(lines, { yPercent: 110 });
      gsap.set([copyRef.current, ctaRef.current, scrollRef.current], {
        opacity: 0,
        y: 18,
      });
      gsap.set(noteRef.current, { opacity: 0, y: 14 });
      gsap.set(mascotEnterRef.current, { opacity: 0, x: 36, y: 0 });

      const tl = gsap.timeline({ defaults: { ease: ease.out } });

      tl.to(
        lines,
        { yPercent: 0, duration: duration.reveal, stagger: 0.1 },
        0.08
      );
      tl.to(
        mascotEnterRef.current,
        {
          opacity: 1,
          x: 0,
          duration: 1.1,
          ease: ease.soft,
          onComplete: () => {
            gsap.set(mascotEnterRef.current, { clearProps: "transform" });
          },
        },
        0.2
      );
      tl.to(
        copyRef.current,
        { opacity: 1, y: 0, duration: 0.7 },
        0.42
      );
      tl.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.6 }, 0.54);
      tl.to(noteRef.current, { opacity: 1, y: 0, duration: 0.7 }, 0.62);
      tl.to(scrollRef.current, { opacity: 1, y: 0, duration: 0.55 }, 0.78);
    }, root);

    return () => ctx.revert();
  }, []);

  const mascot = assets.mascot.hero;

  return (
    <section
      ref={rootRef}
      id="hero"
      data-header-surface="orange"
      className="pm-hero relative z-[2] min-h-[100svh] bg-orange text-black"
    >
      <div className="pm-hero-stage">
        <div className="pm-hero-copy">
          <h1 className="t-hero pm-hero-headline">
            {HEADLINE.map((line) => (
              <span key={line} className="block overflow-hidden">
                <span data-hero-line className="block will-change-transform">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            ref={copyRef}
            className="t-lead mt-5 max-w-[28rem] text-black md:mt-7"
          >
            A creative agency crafting bold ideas and digital experiences.
          </p>

          <div className="mt-7 flex items-start gap-3 md:mt-9 md:block">
            <div ref={ctaRef}>
              <Button href="/#contact" variant="ghost-dark">
                {siteConfig.primaryCta}
              </Button>
            </div>
            <div ref={noteRef} className="pm-hero-note">
              <svg
                className="pm-hero-note-arrow"
                viewBox="0 0 68 42"
                fill="none"
                aria-hidden
              >
                <path
                  d="M62.5 31.5c-9.5.4-21.5-8.2-34.8-16.4C18.4 8.8 9.6 5.6 5.2 8.8"
                  stroke="currentColor"
                  strokeWidth="1.55"
                  strokeLinecap="round"
                />
                <path
                  d="M14.8 5.2c-3.4 1.2-6.8 2.6-9.6 3.7 2.6 1.4 4.8 4.2 6.2 7.4"
                  stroke="currentColor"
                  strokeWidth="1.55"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="pm-hero-note-stack">
                <span className="pm-hero-note-back" aria-hidden />
                <aside className="pm-hero-note-front">
                  <span className="pm-hero-note-tape" aria-hidden />
                  <p className="t-hand leading-[1.05]">
                    Think
                    <br />
                    outside
                    <br />
                    the box
                  </p>
                </aside>
              </div>
            </div>
          </div>

          <a
            ref={scrollRef}
            href="#about"
            className="mt-6 inline-flex items-center gap-2 text-[0.8rem] font-semibold tracking-[0.04em] text-black transition-colors duration-[var(--duration-base)] hover:text-ink min-[390px]:mt-8 md:mt-16"
          >
            Scroll to Explore
            <ArrowDown aria-hidden className="hero-scroll-icon size-4 shrink-0" />
          </a>
        </div>

        <div
          ref={mascotEnterRef}
          className="pm-hero-mascot"
          data-mascot-crop={mascot.crop ?? "full"}
        >
          <Image
            src={mascot.src}
            alt={mascot.alt}
            width={mascot.width}
            height={mascot.height}
            priority
            fetchPriority="high"
            // WebP sources are already compressed; the optimizer rejects them (400).
            unoptimized={mascot.src.toLowerCase().endsWith(".webp")}
            quality={80}
            sizes="(max-width: 767px) 96vw, (max-width: 1439px) 50vw, 44rem"
            className="pm-hero-image"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
}
