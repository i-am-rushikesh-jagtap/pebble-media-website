"use client";

import { useEffect, useRef, useCallback, type RefObject } from "react";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/animations";
import { buildSnakePath } from "@/lib/snake-path";
import { prefersReducedMotion } from "@/lib/utils";

interface SnakeScrollLineProps {
  trackRef: RefObject<HTMLElement | null>;
  sectionCount: number;
}

export default function SnakeScrollLine({
  trackRef,
  sectionCount,
}: SnakeScrollLineProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGCircleElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);

  const syncPath = useCallback(() => {
    const track = trackRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!track || !path || !svg) return 0;

    const height = track.offsetHeight;
    const width = track.offsetWidth;
    const d = buildSnakePath(width, height, sectionCount);

    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.style.width = `${width}px`;
    svg.style.height = `${height}px`;
    path.setAttribute("d", d);

    return path.getTotalLength();
  }, [trackRef, sectionCount]);

  useEffect(() => {
    const track = trackRef.current;
    const path = pathRef.current;
    if (!track || !path) return;

    registerGsap();

    let length = syncPath();
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: prefersReducedMotion() ? 0 : length,
    });

    const placeHead = (progress: number) => {
      const len = path.getTotalLength();
      const drawn = progress * len;
      const point = path.getPointAtLength(drawn);
      headRef.current?.setAttribute("cx", String(point.x));
      headRef.current?.setAttribute("cy", String(point.y));
      glowRef.current?.setAttribute("cx", String(point.x));
      glowRef.current?.setAttribute("cy", String(point.y));
    };

    if (prefersReducedMotion()) {
      placeHead(1);
      return;
    }

    placeHead(0);

    const progress = { value: 0 };

    const tween = gsap.to(progress, {
      value: 1,
      ease: "none",
      scrollTrigger: {
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          const len = path.getTotalLength();
          const drawn = self.progress * len;
          gsap.set(path, { strokeDashoffset: len - drawn });
          placeHead(self.progress);
        },
      },
    });

    const ro = new ResizeObserver(() => {
      length = syncPath();
      gsap.set(path, { strokeDasharray: length });
      const st = tween.scrollTrigger;
      if (st) {
        const drawn = st.progress * length;
        gsap.set(path, { strokeDashoffset: length - drawn });
        placeHead(st.progress);
      }
      ScrollTrigger.refresh();
    });
    ro.observe(track);

    return () => {
      ro.disconnect();
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [trackRef, sectionCount, syncPath]);

  return (
    <svg
      ref={svgRef}
      className="pointer-events-none absolute left-0 top-0 z-0"
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        fill="none"
        stroke="rgba(237, 231, 207, 0.28)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        shapeRendering="geometricPrecision"
      />
      <circle ref={glowRef} r="14" fill="rgba(253, 103, 50, 0.18)" />
      <circle ref={headRef} r="6" fill="#FD6732" />
    </svg>
  );
}
