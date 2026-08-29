import type { Metadata } from "next";
import AnimationPrototype from "@/components/prototypes/AnimationPrototype";

export const metadata: Metadata = {
  title: "Animation Prototype",
  description: "Internal scroll-line animation prototype — not for production.",
  robots: { index: false, follow: false },
};

export default function AnimationPrototypePage() {
  return <AnimationPrototype />;
}
