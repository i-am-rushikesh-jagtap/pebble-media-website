"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { assets } from "@/lib/assets";
import { brandLogos, brandsCopy } from "@/data/brands";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";
import { duration, ease } from "@/styles/tokens";
import "./brands.css";

export default function Brands() {
  const rootRef = useRef<HTMLElement>(null);
  const peekRef = useRef<HTMLDivElement>(null);
  const peekInnerRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    registerGsap();
    const root = rootRef.current;
    if (!root) return;

    let observer: IntersectionObserver | undefined;
    let cancelFailSafe: () => void = () => {};

    const ctx = gsap.context(() => {
      const eyebrow = root.querySelector<HTMLElement>("[data-brands-eyebrow]");
      const lines = root.querySelectorAll<HTMLElement>("[data-brands-line]");
      const lead = root.querySelector<HTMLElement>("[data-brands-lead]");
      const rule = root.querySelector<HTMLElement>("[data-brands-rule]");
      const dot = root.querySelector<HTMLElement>("[data-brands-dot]");
      const items = root.querySelectorAll<HTMLElement>("[data-brand-item]");
      const fades = [eyebrow, lead].filter(Boolean) as HTMLElement[];

      if (prefersReducedMotion()) {
        // Everything stays exactly as server-rendered: fully visible.
        return;
      }

      gsap.set(lines, { yPercent: 110 });
      gsap.set(fades, { opacity: 0, y: 12 });
      if (rule) gsap.set(rule, { scaleX: 0, transformOrigin: "left center" });
      if (dot) gsap.set(dot, { scale: 0 });
      gsap.set(items, { opacity: 0, y: 14 });

      const settle = () => {
        gsap.set(lines, { yPercent: 0, clearProps: "transform" });
        gsap.set(fades, { opacity: 1, y: 0, clearProps: "transform" });
        if (rule) gsap.set(rule, { scaleX: 1, clearProps: "transform" });
        if (dot) gsap.set(dot, { scale: 1, clearProps: "transform" });
        gsap.set(items, { opacity: 1, y: 0, clearProps: "transform" });
      };

      // One-shot reveal, same architecture as About / Services: a paused
      // standalone timeline played by a `once` trigger. It is never linked
      // to a refreshable ScrollTrigger, so resize, rotation, URL-bar
      // changes or font loading cannot rewind it to the hidden state.
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: ease.out },
        onComplete: settle,
      });

      tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.55 }, 0);
      tl.to(lines, { yPercent: 0, duration: duration.reveal, stagger: 0.08 }, 0.06);
      tl.to(lead, { opacity: 1, y: 0, duration: 0.6 }, 0.26);
      if (rule) {
        tl.to(rule, { scaleX: 1, duration: 0.9, ease: ease.inOut }, 0.3);
      }
      if (dot) tl.to(dot, { scale: 1, duration: 0.45, ease: ease.soft }, 0.28);
      tl.to(
        items,
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.04 },
        0.42
      );

      try {
        ScrollTrigger.create({
          trigger: root,
          start: "top 92%",
          once: true,
          onEnter: () => {
            tl.play();
          },
        });
      } catch {
        tl.progress(1);
        settle();
        return;
      }

      // Fail-safe: if the section is on screen but the reveal has not
      // started shortly after, complete it directly so nothing stays hidden.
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

  // Penguin peek. Deliberately a separate effect and timeline so it can
  // never interfere with the logo reveal above. The server-rendered mascot
  // is fully visible; it is only tucked below its mask after hydration and
  // is revealed by a one-shot trigger, with its own fail-safe.
  useLayoutEffect(() => {
    registerGsap();
    const root = rootRef.current;
    const wrap = peekRef.current;
    const inner = peekInnerRef.current;
    if (!root || !wrap || !inner) return;
    if (prefersReducedMotion()) return;

    let observer: IntersectionObserver | undefined;
    let timer: number | undefined;
    let idle: gsap.core.Tween | undefined;

    const ctx = gsap.context(() => {
      gsap.set(inner, { yPercent: 100 });

      const startIdle = () => {
        // Restrained idle: the mascot drifts slightly *down* into its mask
        // and back, so the hard-cropped chest edge is never exposed.
        idle = gsap.to(inner, {
          yPercent: 3,
          duration: 3.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      };

      const peek = gsap.timeline({ paused: true, onComplete: startIdle });
      peek.to(inner, { yPercent: 0, duration: 0.95, ease: ease.soft, delay: 0.15 });

      try {
        ScrollTrigger.create({
          trigger: root,
          start: "bottom bottom",
          once: true,
          onEnter: () => {
            peek.play();
          },
        });
      } catch {
        peek.progress(1);
        return;
      }

      if (typeof IntersectionObserver !== "undefined") {
        observer = new IntersectionObserver(
          ([entry]) => {
            window.clearTimeout(timer);
            idle?.paused(!entry?.isIntersecting);
            if (!entry?.isIntersecting) return;
            timer = window.setTimeout(() => {
              if (peek.progress() === 0 && !peek.isActive()) {
                peek.progress(1);
              }
            }, 900);
          },
          { threshold: 0.05 }
        );
        observer.observe(wrap);
      }
    }, root);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
      ctx.revert();
    };
  }, []);

  // Same Hero artwork; decorative here, so it carries no alt text.
  const mascot = assets.mascot.hero;

  return (
    <section
      ref={rootRef}
      id="brands"
      className="pm-brands"
      aria-labelledby="brands-heading"
    >
      <div className="pm-brands-stage">
        <header className="pm-brands-intro">
          <div className="pm-brands-title">
            <p data-brands-eyebrow className="pm-brands-eyebrow">
              <span className="pm-brands-eyebrow-index">{brandsCopy.index}</span>
              <span className="pm-brands-eyebrow-slash" aria-hidden="true">
                /
              </span>
              <span className="pm-brands-eyebrow-label">{brandsCopy.eyebrow}</span>
            </p>
            <h2 id="brands-heading" className="pm-brands-headline t-display">
              {brandsCopy.headline.map((line) => (
                <span key={line.text} className="pm-brands-line">
                  <span
                    data-brands-line
                    className={
                      line.accent
                        ? "pm-brands-line-inner pm-brands-accent"
                        : "pm-brands-line-inner"
                    }
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h2>
          </div>
          <p data-brands-lead className="pm-brands-lead">
            {brandsCopy.lead}
          </p>
        </header>

        <div className="pm-brands-rule" aria-hidden="true">
          <span data-brands-rule className="pm-brands-rule-line" />
          <span data-brands-dot className="pm-brands-rule-dot" />
        </div>

        <ul role="list" className="pm-brands-grid">
          {brandLogos.map((logo) => {
            const display = Math.min(Math.round(logo.visual / logo.fill), logo.width);
            return (
              <li
                key={logo.id}
                data-brand-item
                data-surface={logo.surface}
                className="pm-brand"
                style={
                  {
                    "--lw": `${display}px`,
                    "--ar": logo.height / logo.width,
                    "--trim": logo.trimY ?? 0,
                  } as CSSProperties
                }
              >
                <span className="pm-brand-mark">
                  <Image
                    src={logo.file}
                    alt={`${logo.name} logo`}
                    width={logo.width}
                    height={logo.height}
                    quality={logo.quality ?? 90}
                    sizes="(max-width: 767px) 160px, 200px"
                    className="pm-brand-image"
                    draggable={false}
                  />
                </span>
              </li>
            );
          })}
          <li data-brand-item className="pm-brand pm-brand-note">
            {/* Same Caveat note at every width: in the last desktop row, and
                as a full-width row beside the penguin below 1024px. */}
            <span className="pm-brand-note-text t-hand">{brandsCopy.note}</span>
            <span className="pm-brand-note-dot" aria-hidden="true" />
          </li>
        </ul>
      </div>

      <div ref={peekRef} className="pm-brands-peek" aria-hidden="true">
        <span ref={peekInnerRef} className="pm-brands-peek-inner">
          <Image
            src={mascot.src}
            alt=""
            width={mascot.width}
            height={mascot.height}
            unoptimized={mascot.src.toLowerCase().endsWith(".webp")}
            quality={80}
            sizes="(max-width: 1279px) 112px, 140px"
            className="pm-brands-peek-image"
            draggable={false}
          />
        </span>
      </div>
    </section>
  );
}
