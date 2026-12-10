import { assets, type SiteAsset } from "@/lib/assets";

export type ServiceId =
  | "performance-video"
  | "ugc-product"
  | "creative-testing"
  | "paid-media"
  | "optimization";

/** Panel surface for sticky-stacked service cards. */
export type ServicePanel =
  | "peach"
  | "sand"
  | "cream"
  | "ink"
  | "orange";

export type Service = {
  id: ServiceId;
  index: string;
  title: string;
  description: string;
  panel: ServicePanel;
  image?: SiteAsset;
  /** CSS object-position for art-directed crops. */
  imagePosition?: string;
};

export const servicesCopy = {
  index: "02",
  eyebrow: "What we do",
  headline: [
    { text: "Creative that", accent: false },
    { text: "Drives", accent: true },
    { text: "Performance.", accent: true },
  ],
  lead:
    "From scroll-stopping creatives to smarter ad campaigns, we help brands turn attention into measurable growth.",
  cta: {
    kicker: "Have a campaign in mind?",
    line: "Let's make it perform.",
    label: "Start a Project",
    href: "/#contact",
  },
} as const;

export const services: Service[] = [
  {
    id: "performance-video",
    index: "01",
    title: "Performance Video Ads",
    description:
      "High-impact video ads designed to capture attention, communicate value and drive action — built for the feed and the funnel.",
    panel: "peach",
    image: assets.services.performanceVideo,
    imagePosition: "72% center",
  },
  {
    id: "ugc-product",
    index: "02",
    title: "UGC & Product Creatives",
    description:
      "Authentic, product-focused creatives that make brands more relatable and compelling — native to the platforms that matter.",
    panel: "sand",
    image: assets.services.ugcProduct,
    imagePosition: "78% center",
  },
  {
    id: "creative-testing",
    index: "03",
    title: "Creative Testing",
    description:
      "Test different hooks, concepts and formats to discover what resonates — then scale winners with confidence, not guesswork.",
    panel: "cream",
    image: assets.services.creativeTesting,
    imagePosition: "50% 48%",
  },
  {
    id: "paid-media",
    index: "04",
    title: "Paid Media Management",
    description:
      "Meta Ads and Google Ads campaign setup and management focused on leads, sales and conversions — not vanity metrics.",
    panel: "ink",
    image: assets.services.paidMedia,
    imagePosition: "50% 45%",
  },
  {
    id: "optimization",
    index: "05",
    title: "Optimization & Reporting",
    description:
      "Ongoing performance monitoring, campaign improvements and clear reporting to guide decisions every week.",
    panel: "orange",
    image: assets.services.optimization,
    imagePosition: "68% center",
  },
];
