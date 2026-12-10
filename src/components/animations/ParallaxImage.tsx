"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/animations";
import { prefersReducedMotion, cn } from "@/lib/utils";

type ParallaxImageProps = {
  className?: string;
  amount?: number;
  children: ReactNode;
};

export default function ParallaxImage({
  className,
  amount = 36,
  children,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerGsap();
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;

    const tween = gsap.fromTo(
      node,
      { y: amount },
      {
        y: -amount,
        ease: "none",
        scrollTrigger: {
          trigger: node,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      ScrollTrigger.refresh();
    };
  }, [amount]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
