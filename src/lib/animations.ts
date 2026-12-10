"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { duration, ease } from "@/styles/tokens";
import { prefersReducedMotion } from "./utils";

let registered = false;

export function registerGsap() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({
    ease: ease.out,
    duration: duration.reveal,
  });
  registered = true;

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh, { passive: true });
  window.addEventListener("resize", refresh, { passive: true });
  if (document.fonts?.ready) {
    void document.fonts.ready.then(refresh).catch(() => undefined);
  }
}

export function fadeUp(
  element: gsap.TweenTarget,
  options?: { delay?: number; duration?: number; y?: number }
) {
  if (!element) return;

  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, y: 0 });
    return;
  }

  gsap.from(element, {
    opacity: 0,
    y: options?.y ?? 40,
    duration: options?.duration ?? duration.reveal,
    delay: options?.delay ?? 0,
    ease: ease.out,
  });
}

export function revealOnScroll(
  element: gsap.TweenTarget,
  trigger: Element,
  options?: { y?: number; stagger?: number }
) {
  if (!element) return;

  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, y: 0, clearProps: "transform" });
    return;
  }

  gsap.from(element, {
    opacity: 0,
    y: options?.y ?? 36,
    duration: duration.reveal,
    stagger: options?.stagger ?? 0.08,
    ease: ease.out,
    scrollTrigger: {
      trigger,
      start: "top 82%",
      toggleActions: "play none none none",
    },
  });
}

export { gsap, ScrollTrigger };
