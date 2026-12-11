"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { assets } from "@/lib/assets";
import { aboutCopy } from "@/data/about";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";
import { duration, ease } from "@/styles/tokens";
import "./about.css";

export default function About() {
  const rootRef = useRef<HTMLElement>(null);
  const mascotRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    registerGsap();
    const root = rootRef.current;
    if (!root) return;

    let observer: IntersectionObserver | undefined;
    let cancelFailSafe: () => void = () => {};

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll<HTMLElement>("[data-about-line]");
      const reduced = prefersReducedMotion();

      if (reduced) {
        gsap.set(lines, { yPercent: 0 });
        gsap.set([bodyRef.current, mascotRef.current], {
          opacity: 1,
          x: 0,
          y: 0,
        });
        return;
      }

      gsap.set(lines, { yPercent: 110 });
      gsap.set(bodyRef.current, { opacity: 0, y: 16 });
      gsap.set(mascotRef.current, { opacity: 0, x: 18, y: 0 });

      const settle = () => {
        gsap.set(lines, { yPercent: 0, clearProps: "transform" });
        gsap.set(bodyRef.current, { opacity: 1, y: 0, clearProps: "transform" });
        gsap.set(mascotRef.current, {
          opacity: 1,
          x: 0,
          y: 0,
          clearProps: "transform",
        });
      };

      // One-shot reveal. The timeline is standalone and played by a
      // one-time trigger; it is deliberately NOT attached to a ScrollTrigger
      // via the `scrollTrigger` option with `invalidateOnRefresh`. On every
      // refresh (resize, URL-bar show/hide, rotation, font load) that setup
      // rewound the finished reveal to its masked start state and left the
      // headline hidden. Once it completes, nothing can hide it again.
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: ease.out },
        onComplete: settle,
      });

      tl.to(lines, { yPercent: 0, duration: duration.reveal, stagger: 0.07 }, 0);
      tl.to(
        mascotRef.current,
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: ease.soft,
        },
        0.12
      );
      tl.to(bodyRef.current, { opacity: 1, y: 0, duration: 0.64 }, 0.22);

      // Fire as the section enters the viewport (or immediately when it is
      // already on/above screen), so masked headline lines are never left
      // empty while the eyebrow is already visible.
      try {
        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          once: true,
          onEnter: () => {
            tl.play();
          },
        });
      } catch {
        // Animation initialisation failed: show everything.
        tl.progress(1);
        settle();
        return;
      }

      // Fail-safe: if the section is on screen but the timeline has not
      // started shortly after (stale trigger positions, scroll restoration,
      // layout shifts), complete the reveal directly.
      if (typeof IntersectionObserver !== "undefined") {
        let timer: number | undefined;
        observer = new IntersectionObserver(
          ([entry]) => {
            window.clearTimeout(timer);
            if (!entry?.isIntersecting) return;
            timer = window.setTimeout(() => {
              if (tl.progress() === 0 && !tl.isActive()) {
                tl.progress(1);
                settle();
              }
            }, 900);
          },
          { threshold: 0.05 }
        );
        observer.observe(root);
        cancelFailSafe = () => window.clearTimeout(timer);
      }
    }, root);

    return () => {
      cancelFailSafe();
      observer?.disconnect();
      ctx.revert();
    };
  }, []);

  const mascot = assets.mascot.about;

  return (
    <section ref={rootRef} id="about" className="pm-about">
      <div className="pm-about-stage">
        <header className="pm-about-intro">
          <p className="pm-about-eyebrow">
            <span className="pm-about-eyebrow-index">{aboutCopy.index}</span>
            <span className="pm-about-eyebrow-slash" aria-hidden="true">
              /
            </span>
            <span className="pm-about-eyebrow-label">{aboutCopy.eyebrow}</span>
          </p>
          <h2 className="pm-about-headline t-display">
            {aboutCopy.headline.map((line) => (
              <span key={line.text} className="pm-about-line">
                <span
                  data-about-line
                  className={
                    line.accent
                      ? "pm-about-line-inner pm-about-accent"
                      : "pm-about-line-inner"
                  }
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h2>
        </header>

        <div ref={mascotRef} className="pm-about-mascot">
          <Image
            src={mascot.src}
            alt={mascot.alt}
            width={mascot.width}
            height={mascot.height}
            // WebP sources are already compressed; the optimizer rejects them (400).
            unoptimized={mascot.src.toLowerCase().endsWith(".webp")}
            quality={80}
            sizes="(max-width: 899px) 90vw, 42vw"
            className="pm-about-image"
            draggable={false}
          />
        </div>

        <div ref={bodyRef} className="pm-about-body">
          <p className="pm-about-philosophy t-lead text-ink">
            {aboutCopy.philosophy}
          </p>
          <p className="pm-about-agency t-body text-muted">{aboutCopy.whatWeDo}</p>
          <p className="pm-about-agency t-body text-muted">{aboutCopy.noFluff}</p>
          <div className="pm-about-close">
            <p className="pm-about-momentum">{aboutCopy.closing}</p>
            <p className="pm-about-hand t-hand">{aboutCopy.started}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
