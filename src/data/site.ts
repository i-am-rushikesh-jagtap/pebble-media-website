export const siteConfig = {
  name: "Pebble Media",
  tagline: "We build brands",
  description:
    "Pebble Media is a creative agency crafting bold ideas and digital experiences — branding, content, social, performance and websites.",
  url: "https://pebblemedia.in",
  email: "contact@pebbleads.in",
  location: "India",
  whatsapp: {
    /** Business WhatsApp number (digits only, with country code, no +). */
    number: "918055556535",
    display: "+91 80555 56535",
    defaultMessage:
      "Hi Pebble Media, I'd like to discuss a project for our brand.",
  },
  social: {
    instagram: "https://www.instagram.com/pebblemedia_agency",
    linkedin: "https://www.linkedin.com/company/pebblemedia/",
  },
  primaryCta: "Start a Project",
  navCta: "Let's Talk",
  contactCta: "Get in Touch",
  /** Default social-share image (1200×630). Relative to `public/`. */
  shareImage: "/assets/branding/og-default.jpg",
  shareImageAlt: "Pebble Media — We build brands",
} as const;

export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message ?? siteConfig.whatsapp.defaultMessage
  );
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${text}`;
}

export const openGraphDefaults = {
  siteName: siteConfig.name,
  locale: "en_IN",
  type: "website" as const,
  images: [
    {
      url: siteConfig.shareImage,
      width: 1200,
      height: 630,
      alt: siteConfig.shareImageAlt,
    },
  ],
};
