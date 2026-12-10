"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";
import { duration, ease } from "@/styles/tokens";

/**
 * Restrained editorial entrance for the Journal (homepage section and
 * /journal). Server components render all markup fully visible; this wrapper
 * only hides and reveals marked descendants after hydration.
 *
 * Markers (all optional, per `[data-jm-group]`):
 *   data-jm-line         headline line, rises from a mask
 *   data-jm-reveal       small fade + lift
 *   data-jm-media        image frame, wiped open (inner image eases from 1.06)
 *   data-jm-media-inner  the element inside the frame that settles in scale
 *   data-jm-rule/-dot    divider that draws in
 *
 * Same architecture as About / Services / Brands: each group is a paused,
 * standalone timeline played once by a `once` trigger (never linked to a
 * refreshable ScrollTrigger), with an IntersectionObserver fail-safe, a
 * try/catch fallback and a reduced-motion early exit.
 */
type JournalMotionProps = {
  as?: "section" | "div";
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
  children: ReactNode;
};

export default function JournalMotion({
  as: Tag = "div",
  className,
  id,
  "aria-labelledby": labelledBy,
  children,
}: JournalMotionProps) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    registerGsap();
    const root = rootRef.current;
    if (!root) return;

    // Everything stays exactly as server-rendered: fully visible.
    if (prefersReducedMotion()) return;

    let observer: IntersectionObserver | undefined;
    const timers = new Map<Element, number>();

    const ctx = gsap.context(() => {
      const groups = root.querySelectorAll<HTMLElement>("[data-jm-group]");
      const runs = new Map<Element, { tl: gsap.core.Timeline; settle: () => void }>();

      groups.forEach((group) => {
        const lines = group.querySelectorAll<HTMLElement>("[data-jm-line]");
        const fades = group.querySelectorAll<HTMLElement>("[data-jm-reveal]");
        const frames = group.querySelectorAll<HTMLElement>("[data-jm-media]");
        const inners = group.querySelectorAll<HTMLElement>("[data-jm-media-inner]");
        const rule = group.querySelector<HTMLElement>("[data-jm-rule]");
        const dot = group.querySelector<HTMLElement>("[data-jm-dot]");

        if (!lines.length && !fades.length && !frames.length && !rule) return;

        // GSAP warns about empty targets, so only touch what exists.
        if (lines.length) gsap.set(lines, { yPercent: 110 });
        if (fades.length) gsap.set(fades, { opacity: 0, y: 14 });
        if (frames.length) gsap.set(frames, { clipPath: "inset(0% 0% 100% 0%)" });
        if (inners.length) gsap.set(inners, { scale: 1.06 });
        if (rule) gsap.set(rule, { scaleX: 0, transformOrigin: "left center" });
        if (dot) gsap.set(dot, { scale: 0 });

        const settle = () => {
          if (lines.length) gsap.set(lines, { yPercent: 0, clearProps: "transform" });
          if (fades.length) gsap.set(fades, { opacity: 1, y: 0, clearProps: "transform" });
          if (frames.length) gsap.set(frames, { clearProps: "clipPath" });
          if (inners.length) gsap.set(inners, { scale: 1, clearProps: "transform" });
          if (rule) gsap.set(rule, { scaleX: 1, clearProps: "transform" });
          if (dot) gsap.set(dot, { scale: 1, clearProps: "transform" });
        };

        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: ease.out },
          onComplete: settle,
        });

        if (frames.length) {
          tl.to(frames, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: ease.inOut }, 0);
          tl.to(inners, { scale: 1, duration: 1.4 }, 0);
        }
        if (lines.length) {
          tl.to(lines, { yPercent: 0, duration: duration.reveal, stagger: 0.08 }, 0.04);
        }
        if (fades.length) {
          tl.to(fades, { opacity: 1, y: 0, duration: 0.6, stagger: 0.07 }, 0.2);
        }
        if (rule) tl.to(rule, { scaleX: 1, duration: 0.9, ease: ease.inOut }, 0.2);
        if (dot) tl.to(dot, { scale: 1, duration: 0.45, ease: ease.soft }, 0.2);

        runs.set(group, { tl, settle });

        try {
          ScrollTrigger.create({
            trigger: group,
            start: "top 90%",
            once: true,
            onEnter: () => {
              tl.play();
            },
          });
        } catch {
          tl.progress(1);
          settle();
          runs.delete(group);
        }
      });

      // Fail-safe: a group that is on screen but has not started shortly
      // after is completed directly, so nothing can stay hidden.
      if (runs.size > 0 && typeof IntersectionObserver !== "undefined") {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              const run = runs.get(entry.target);
              if (!run) continue;
              window.clearTimeout(timers.get(entry.target));
              if (!entry.isIntersecting) continue;
              timers.set(
                entry.target,
                window.setTimeout(() => {
                  if (run.tl.progress() === 0 && !run.tl.isActive()) {
                    run.tl.progress(1);
                    run.settle();
                  }
                }, 900),
              );
            }
          },
          { threshold: 0.05 },
        );
        runs.forEach((_, group) => observer?.observe(group));
      }
    }, root);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      observer?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <Tag
      ref={rootRef as never}
      id={id}
      className={className}
      aria-labelledby={labelledBy}
    >
      {children}
    </Tag>
  );
}
