"use client";

import { useEffect } from "react";

/** How long after arrival the target is kept in place while layout settles. */
const SETTLE_MS = 2000;
const TOLERANCE_PX = 2;

/**
 * Lands on `/#section` when the visitor arrives from another page.
 *
 * The browser starts its own (smooth) scroll to the fragment, but the
 * ScrollTrigger refreshes that run on `load` and when fonts finish loading
 * reset the scroll position partway through, so the page ended up near the
 * top. After arrival this jumps to the target (honouring the sticky Header
 * through the `scroll-margin-top` already set on sections) and keeps it
 * aligned while layout settles. Any user input hands control back at once.
 *
 * Clicks on the homepage itself are plain in-page anchors, so they keep the
 * existing smooth scroll and never reach this code.
 */
export default function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;

    // Back/forward restores the visitor's own scroll position.
    const [navigation] = performance.getEntriesByType(
      "navigation",
    ) as PerformanceNavigationTiming[];
    if (navigation?.type === "back_forward") return;

    const inputEvents = ["wheel", "touchstart", "keydown", "pointerdown"];
    let frame = 0;
    let stopped = false;

    const stop = () => {
      stopped = true;
      window.cancelAnimationFrame(frame);
      for (const event of inputEvents) window.removeEventListener(event, stop);
    };
    for (const event of inputEvents) {
      window.addEventListener(event, stop, { passive: true });
    }

    const align = () => {
      const target = document.getElementById(id);
      if (!target) return;
      const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const delta = target.getBoundingClientRect().top - offset;
      if (Math.abs(delta) > TOLERANCE_PX) {
        window.scrollBy({ top: delta, behavior: "instant" });
      }
    };

    const startedAt = performance.now();
    const tick = () => {
      if (stopped) return;
      align();
      if (performance.now() - startedAt < SETTLE_MS) {
        frame = window.requestAnimationFrame(tick);
      } else {
        stop();
      }
    };
    tick();

    return stop;
  }, []);

  return null;
}
