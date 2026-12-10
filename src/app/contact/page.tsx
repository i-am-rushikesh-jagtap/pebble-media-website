import type { Metadata } from "next";
import ContactPage from "@/components/sections/ContactPage";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a conversation with ${siteConfig.name} on WhatsApp or send a quick project brief.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function Page() {
  return <ContactPage />;
}
