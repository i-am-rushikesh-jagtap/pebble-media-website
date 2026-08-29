"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/utils";

export default function Loader() {
  const [visible, setVisible] = useState(() => !prefersReducedMotion());
  const [phase, setPhase] = useState<"pebble" | "ripple" | "done">("pebble");

  useEffect(() => {
    if (!visible) return;

    const t1 = setTimeout(() => setPhase("ripple"), 600);
    const t2 = setTimeout(() => setPhase("done"), 1400);
    const t3 = setTimeout(() => setVisible(false), 1800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] flex items-center justify-center bg-pebble-dark transition-opacity duration-500 ${
        phase === "done" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <div className="relative flex flex-col items-center gap-6">
        <span className="display-text text-2xl font-bold tracking-tight text-pebble-cream md:text-3xl">
          PEBBLE
        </span>
        <div className="relative flex h-16 w-16 items-center justify-center">
          <span className="absolute h-2 w-2 rounded-full bg-pebble-orange" />
          {phase === "ripple" && (
            <>
              <span className="loader-ripple absolute h-8 w-8 rounded-full border border-pebble-orange/40" />
              <span
                className="loader-ripple absolute h-8 w-8 rounded-full border border-pebble-orange/20"
                style={{ animationDelay: "0.3s" }}
              />
            </>
          )}
        </div>
        {phase === "ripple" && (
          <span className="text-xs uppercase tracking-[0.3em] text-pebble-stone">
            Ripple
          </span>
        )}
      </div>
    </div>
  );
}
