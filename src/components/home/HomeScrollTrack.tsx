"use client";

import { useRef, type ReactNode } from "react";
import SnakeScrollLine from "@/components/interactions/SnakeScrollLine";

/** Number of homepage narrative sections the snake path weaves through */
export const HOME_SECTION_COUNT = 8;

interface HomeScrollTrackProps {
  children: ReactNode;
}

export default function HomeScrollTrack({ children }: HomeScrollTrackProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative overflow-x-clip">
      <div ref={trackRef} className="relative">
        <SnakeScrollLine
          trackRef={trackRef}
          sectionCount={HOME_SECTION_COUNT}
        />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
