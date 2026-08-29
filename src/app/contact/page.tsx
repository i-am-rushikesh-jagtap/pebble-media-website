import type { Metadata } from "next";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Pebble Media. Let's turn your next idea into something people remember.",
};

export default function ContactPage() {
  return (
    <div className="pt-[var(--nav-height)]">
      <ContactSection />
    </div>
  );
}
