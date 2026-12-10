"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { fadeUp, registerGsap } from "@/lib/animations";
import { cn } from "@/lib/utils";

type RevealProps = {
  as?: "div" | "section" | "article" | "header" | "p";
  delay?: number;
  y?: number;
  className?: string;
  children: ReactNode;
};

export default function Reveal({
  as: Tag = "div",
  delay = 0,
  y = 36,
  className,
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();
    if (ref.current) fadeUp(ref.current, { delay, y });
  }, [delay, y]);

  return (
    <Tag ref={ref as never} className={cn(className)}>
      {children}
    </Tag>
  );
}
