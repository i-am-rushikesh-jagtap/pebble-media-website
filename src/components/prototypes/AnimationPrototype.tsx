"use client";

import { useRef } from "react";
import Link from "next/link";
import SnakeScrollLine from "@/components/interactions/SnakeScrollLine";

const SECTIONS = [
  {
    eyebrow: "Selected Work",
    title: "WORK THAT MOVES.",
    body: "Scroll slowly — one continuous line flows down the page in smooth, curvy sweeps.",
    align: "left" as const,
  },
  {
    eyebrow: "Create. Connect. Convert.",
    title: "ONE CREATIVE SYSTEM.",
    body: "The path curves gently at every turn — no sharp corners, like a snake in motion.",
    align: "right" as const,
  },
  {
    eyebrow: "Capabilities",
    title: "MANY WAYS TO GROW.",
    body: "Broad sweeps left and right as you move through each section.",
    align: "left" as const,
  },
  {
    eyebrow: "Philosophy",
    title: "ATTENTION IS EARNED.",
    body: "The line follows your scroll position from the first section to the last.",
    align: "right" as const,
  },
  {
    eyebrow: "Get in touch",
    title: "MAKE SOME NOISE.",
    body: "Start and finish settle softly at the centre — confirm if this feels right.",
    align: "left" as const,
  },
];

export default function AnimationPrototype() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative overflow-x-clip">
      <div ref={trackRef} className="relative pb-24">
        <SnakeScrollLine trackRef={trackRef} sectionCount={SECTIONS.length} />

        <div className="section-padding container-site relative z-10 pb-8 pt-[calc(var(--nav-height)+1.5rem)]">
          <header className="border-b border-pebble-border pb-8 lg:pb-10">
            <p className="text-eyebrow text-pebble-orange">Prototype — Snake Line</p>
            <h1 className="display-text mt-2 text-section-title font-bold text-pebble-cream">
              Curvy scroll path
            </h1>
            <p className="text-body mt-4 max-w-2xl text-pebble-cream-muted">
              Same line component now integrated on the homepage. This page
              remains for isolated testing.
            </p>
            <Link
              href="/"
              className="link-underline mt-5 inline-block text-eyebrow text-pebble-stone hover:text-pebble-cream"
            >
              ← Back to homepage
            </Link>
          </header>
        </div>

        {SECTIONS.map((section) => (
          <section
            key={section.title}
            className="section-padding relative z-10 py-16 sm:py-24 lg:py-28"
          >
            <div
              className={`container-site ${
                section.align === "right"
                  ? "ml-auto max-w-xl lg:max-w-2xl lg:pr-[8%]"
                  : "max-w-xl lg:max-w-2xl lg:pl-[8%]"
              }`}
            >
              <p className="text-eyebrow text-pebble-stone">{section.eyebrow}</p>
              <h2 className="display-text text-section-title mt-3 font-bold text-pebble-cream">
                {section.title}
              </h2>
              <p className="text-body mt-5 text-pebble-cream-muted">{section.body}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
