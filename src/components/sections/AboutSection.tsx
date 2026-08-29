"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/animations";
import Button from "@/components/ui/Button";
import { prefersReducedMotion } from "@/lib/utils";

const beliefs = [
  "Attention is earned.",
  "Creativity without strategy is decoration.",
  "Strategy without creativity is invisible.",
  "The best campaigns make people feel something and do something.",
  "The goal is not simply impressions.",
  "The goal is movement.",
];

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion() || !ref.current) return;

    gsap.from(ref.current.querySelectorAll("[data-belief]"), {
      opacity: 0,
      x: -30,
      stagger: 0.1,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: ref.current, start: "top 70%" },
    });
  }, []);

  return (
    <section
      ref={ref}
      className="section-padding section-gap mx-auto max-w-[1600px]"
      aria-labelledby="about-heading"
    >
      <div className="grid gap-16 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-pebble-stone">
            About Pebble
          </p>
          <h2
            id="about-heading"
            className="display-text mt-4 text-[clamp(2rem,5vw,4rem)] font-bold text-pebble-cream"
          >
            A creative growth partner for brands that refuse to blend in.
          </h2>
          <p className="mt-6 text-lg text-pebble-cream-muted leading-relaxed">
            Pebble helps brands grow through strategically designed creative,
            advertising, content, storytelling, performance marketing, and
            experiences. We&apos;re not here to fill feeds. We&apos;re here to
            make brands matter.
          </p>
          <div className="mt-8">
            <Button href="/about" variant="secondary">
              Our Story
            </Button>
          </div>
        </div>

        <ul className="space-y-6">
          {beliefs.map((belief) => (
            <li
              key={belief}
              data-belief
              className="border-b border-pebble-border pb-6 text-lg text-pebble-cream md:text-xl"
            >
              {belief}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
