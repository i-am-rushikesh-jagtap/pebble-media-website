import type { Metadata } from "next";
import ReelShowcase from "@/components/portfolio/ReelShowcase";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected creative work from Pebble Media — vertical reels, campaigns, and brand content.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="WORK THAT MOVES."
        description="Native 9:16 creative built for the way people actually watch."
      />
      <ReelShowcase featuredOnly={false} showHeader={false} compact />
    </>
  );
}
