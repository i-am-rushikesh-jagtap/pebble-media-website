"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";
import { isTouchDevice, prefersReducedMotion } from "@/lib/utils";

type MagneticOptions = {
  /** How far the element tracks the cursor (0–1). ~0.3 feels classy. */
  strength?: number;
  enabled?: boolean;
};

/**
 * Soft magnetic pull toward the cursor on fine pointers.
 * No-ops on touch devices and when reduced motion is preferred.
 */
export function useMagnetic<T extends HTMLElement>(
  options: MagneticOptions = {}
) {
  const ref = useRef<T>(null);
  const { strength = 0.3, enabled = true } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    if (prefersReducedMotion() || isTouchDevice()) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.42, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);
      xTo(offsetX * strength);
      yTo(offsetY * strength);
    };

    const reset = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", reset);
    el.addEventListener("pointercancel", reset);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", reset);
      el.removeEventListener("pointercancel", reset);
      gsap.set(el, { x: 0, y: 0, clearProps: "transform" });
    };
  }, [enabled, strength]);

  return ref;
}
