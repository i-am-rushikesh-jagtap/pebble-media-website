"use client";

import { useEffect, useRef, useState } from "react";
import { isTouchDevice, prefersReducedMotion } from "@/lib/utils";

type CursorLabel = "default" | "view" | "lets-go" | "explore";

function cursorEnabled() {
  return !isTouchDevice() && !prefersReducedMotion();
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled] = useState(cursorEnabled);
  const [label, setLabel] = useState<CursorLabel>("default");
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let raf = 0;

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      // Snappy follow — was 0.15 (too laggy)
      pos.current.x += (target.current.x - pos.current.x) * 0.55;
      pos.current.y += (target.current.y - pos.current.y) * 0.55;
      cursor.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      raf = requestAnimationFrame(animate);
    };

    const onEnter = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      const type = el.dataset.cursor as CursorLabel | undefined;
      setLabel(type || "default");
      cursor.classList.add("cursor-active");
      if (type === "view" || type === "lets-go" || type === "explore") {
        cursor.classList.add("cursor-expanded");
      }
    };

    const onLeave = () => {
      setLabel("default");
      cursor.classList.remove("cursor-active", "cursor-expanded");
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(animate);

    const interactive = document.querySelectorAll("[data-cursor]");
    interactive.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      interactive.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [enabled]);

  if (!enabled) return null;

  const labelText = {
    default: "",
    view: "VIEW",
    "lets-go": "LET'S GO",
    explore: "EXPLORE",
  };

  return (
    <>
      <style jsx global>{`
        .custom-cursor {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 9999;
          pointer-events: none;
          mix-blend-mode: difference;
          will-change: transform;
        }
        .custom-cursor-inner {
          position: absolute;
          top: -6px;
          left: -6px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #ede7cf;
          transition: width 0.18s cubic-bezier(0.22, 1, 0.36, 1),
            height 0.18s cubic-bezier(0.22, 1, 0.36, 1),
            top 0.18s cubic-bezier(0.22, 1, 0.36, 1),
            left 0.18s cubic-bezier(0.22, 1, 0.36, 1),
            background 0.15s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .custom-cursor.cursor-expanded .custom-cursor-inner {
          width: 72px;
          height: 72px;
          top: -36px;
          left: -36px;
          background: #fd6732;
          mix-blend-mode: normal;
        }
        .custom-cursor-label {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: #171717;
          opacity: 0;
          transition: opacity 0.12s ease;
        }
        .custom-cursor.cursor-expanded .custom-cursor-label {
          opacity: 1;
        }
      `}</style>
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
        <div className="custom-cursor-inner">
          <span className="custom-cursor-label">
            {labelText[label]}
          </span>
        </div>
      </div>
    </>
  );
}
