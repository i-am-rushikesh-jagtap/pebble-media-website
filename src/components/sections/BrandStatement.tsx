"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";

const lines = [
  { text: "THE INTERNET DOESN'T NEED", accent: false },
  { text: "MORE CONTENT.", accent: true },
  { text: "It needs something worth stopping for.", accent: false, sub: true },
];

export default function BrandStatement() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion() || !ref.current) return;

    const words = ref.current.querySelectorAll("[data-word]");
    gsap.from(words, {
      opacity: 0,
      y: 60,
      rotateX: -30,
      stagger: 0.04,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 70%",
        end: "top 30%",
        scrub: 1,
      },
    });
  }, []);

  return (
    <section
      ref={ref}
      className="section-padding section-gap mx-auto max-w-[1600px]"
      aria-labelledby="brand-statement"
    >
      <h2 id="brand-statement" className="sr-only">
        Brand statement
      </h2>
      <div className="max-w-5xl">
        {lines.map((line, li) => (
          <p
            key={li}
            className={`display-text font-bold ${
              line.sub
                ? "mt-8 text-2xl text-pebble-cream-muted md:text-4xl"
                : "text-[clamp(2rem,6vw,5rem)] leading-[1.05] " +
                  (line.accent ? "text-pebble-accent" : "text-pebble-cream")
            }`}
          >
            {line.text.split(" ").map((word, wi) => (
              <span
                key={wi}
                data-word
                className="mr-[0.25em] inline-block"
              >
                {word}
              </span>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
}
