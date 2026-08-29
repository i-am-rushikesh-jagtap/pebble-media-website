"use client";

import { useState, useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";

const stages = [
  {
    id: "create",
    number: "01",
    title: "CREATE",
    flow: "IDEA → STORY",
    items: ["Ideas.", "Concepts.", "Stories."],
  },
  {
    id: "connect",
    number: "02",
    title: "CONNECT",
    flow: "CULTURE → ATTENTION",
    items: ["People.", "Culture.", "Attention."],
  },
  {
    id: "convert",
    number: "03",
    title: "CONVERT",
    flow: "ATTENTION → ACTION",
    items: ["Action.", "Growth.", "Impact."],
  },
];

export default function CreateConnectConvert() {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const stage = stages[active];

  useEffect(() => {
    if (prefersReducedMotion() || !panelRef.current) return;
    registerGsap();

    gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
    );
  }, [active]);

  return (
    <section
      className="section-padding section-gap-sm border-y border-pebble-border bg-pebble-dark-light/20"
      aria-labelledby="ccc-heading"
    >
      <div className="container-site">
        <p className="text-eyebrow text-pebble-stone">Create. Connect. Convert.</p>
        <h2
          id="ccc-heading"
          className="display-text text-section-sub mt-2 max-w-[22ch] font-bold text-pebble-cream lg:mt-3"
        >
          One creative system. Three stages of growth.
        </h2>

        <div className="mt-6 lg:mt-8 lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Stage selector */}
          <div className="lg:col-span-4">
            <div className="tab-scroll-bleed overflow-x-clip lg:overflow-visible">
              <div className="tab-scroll lg:flex-col lg:gap-0 lg:border-l lg:border-pebble-border">
                {stages.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActive(i)}
                    className={`touch-target group flex w-full shrink-0 items-center gap-4 border-b border-pebble-border/40 px-0 py-3 text-left transition-colors lg:px-4 lg:py-4 ${
                      active === i
                        ? "text-pebble-orange"
                        : "text-pebble-cream-muted hover:text-pebble-cream"
                    }`}
                  >
                    <span
                      className={`display-text text-sm font-bold ${active === i ? "text-pebble-orange" : "text-pebble-stone"}`}
                    >
                      {s.number}
                    </span>
                    <span className="display-text text-lg font-bold uppercase tracking-wide lg:text-xl">
                      {s.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active stage panel */}
          <div className="relative mt-5 lg:col-span-8 lg:mt-0">
            <div
              ref={panelRef}
              key={stage.id}
              className="relative overflow-hidden border border-pebble-border bg-pebble-dark/50 p-5 sm:p-6 lg:p-8"
            >
              <span
                className="display-text pointer-events-none absolute -right-2 -top-4 text-[clamp(4rem,12vw,8rem)] font-bold leading-none text-pebble-orange/[0.06]"
                aria-hidden="true"
              >
                {stage.number}
              </span>

              <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="text-eyebrow text-pebble-orange">{stage.flow}</p>
                  <p className="display-text mt-2 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none text-pebble-cream">
                    {stage.title}
                  </p>
                  <ul className="mt-5 space-y-2 lg:mt-6">
                    {stage.items.map((item) => (
                      <li
                        key={item}
                        className="text-body border-b border-pebble-border/40 pb-2 text-pebble-cream last:border-0"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="hidden min-w-[140px] border-l border-pebble-border/50 pl-6 lg:block"
                  aria-hidden="true"
                >
                  <p className="text-[9px] uppercase tracking-[0.24em] text-pebble-stone">
                    Stage
                  </p>
                  <p className="display-text mt-1 text-4xl font-bold text-pebble-orange/30">
                    {stage.number}
                  </p>
                  <div className="mt-4 h-px w-full bg-pebble-border" />
                  <p className="mt-3 text-[9px] uppercase leading-relaxed tracking-[0.2em] text-pebble-stone">
                    {stage.flow.replace(" → ", " / ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
