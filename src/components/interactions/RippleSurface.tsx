"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/utils";

interface RippleSurfaceProps {
  children: React.ReactNode;
  className?: string;
}

export default function RippleSurface({ children, className = "" }: RippleSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const surface = ref.current;
    const ripple = rippleRef.current;
    if (!surface || !ripple) return;

    const onMove = (e: MouseEvent) => {
      const rect = surface.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.opacity = "1";
      ripple.style.transform = "translate(-50%, -50%) scale(1)";
    };

    const onLeave = () => {
      ripple.style.opacity = "0";
      ripple.style.transform = "translate(-50%, -50%) scale(0.5)";
    };

    surface.addEventListener("mousemove", onMove);
    surface.addEventListener("mouseleave", onLeave);

    return () => {
      surface.removeEventListener("mousemove", onMove);
      surface.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={`ripple-surface ${className}`}>
      <div
        ref={rippleRef}
        className="pointer-events-none absolute z-0 h-[300px] w-[300px] rounded-full opacity-0 transition-all duration-700 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(253,103,50,0.08) 0%, rgba(253,103,50,0.02) 40%, transparent 70%)",
          transform: "translate(-50%, -50%) scale(0.5)",
        }}
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
