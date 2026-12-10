import type { Metadata } from "next";
import PhaseOneBoard from "@/components/foundation/PhaseOneBoard";

export const metadata: Metadata = {
  title: "Design foundation",
  robots: { index: false, follow: false },
};

export default function FoundationPage() {
  return <PhaseOneBoard />;
}
