"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/animations";
import { prefersReducedMotion, cn } from "@/lib/utils";
import { duration, ease } from "@/styles/tokens";

type TextRevealProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
};

export default function TextReveal({
  text,
  as: Tag = "h2",
  className,
}: TextRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const lines = text.split("\n");

  useEffect(() => {
    registerGsap();
    const root = ref.current;
    if (!root) return;

    const words = root.querySelectorAll("[data-word]");
    if (prefersReducedMotion()) {
      gsap.set(words, { opacity: 1, y: 0 });
      return;
    }

    gsap.from(words, {
      yPercent: 110,
      opacity: 0,
      duration: duration.reveal,
      stagger: 0.06,
      ease: ease.out,
    });
  }, []);

  return (
    <Tag ref={ref as never} className={cn(className)}>
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden">
          {line.split(" ").map((word, index) => (
            <span key={`${line}-${word}-${index}`} data-word className="inline-block mr-[0.22em]">
              {word}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
