"use client";

import { useEffect } from "react";
import { registerGsap } from "@/lib/animations";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    registerGsap();
  }, []);

  return <>{children}</>;
}
