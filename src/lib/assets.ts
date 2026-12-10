export type SiteAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect: `${number}:${number}`;
  ready: boolean;
  notes: string;
  /** Source-image crop. Swap `src` to replace the file without touching Hero. */
  crop?: "hard-bottom" | "full";
};

export const assets = {
  branding: {
    logo: {
      src: "/assets/branding/pebble-logo.svg",
      alt: "Pebble Media",
      width: 1393,
      height: 483,
      aspect: "1393:483",
      ready: true,
      notes: "Primary orange wordmark. Use on cream.",
    },
    logoLight: {
      src: "/assets/branding/pebble-logo-light.svg",
      alt: "Pebble Media",
      width: 1393,
      height: 483,
      aspect: "1393:483",
      ready: true,
      notes: "Light wordmark. Use on orange or black.",
    },
    logoDark: {
      src: "/assets/branding/pebble-logo-dark.svg",
      alt: "Pebble Media",
      width: 1393,
      height: 483,
      aspect: "1393:483",
      ready: true,
      notes: "Dark wordmark. Use on cream if higher contrast is needed.",
    },
  },
  mascot: {
    hero: {
      src: "/assets/mascot/pebble-penguin-hero.webp",
      alt: "Pebble Media penguin mascot in a two-tone cap, looking toward the headline",
      width: 900,
      height: 798,
      aspect: "900:798",
      ready: true,
      crop: "hard-bottom",
      notes:
        "Approved identity as display-sized WebP (original PNG retained). Hard-cropped through the chest. Keep this edge inside the orange hero.",
    },
    about: {
      src: "/assets/mascot/pebble-penguin-about.webp",
      alt: "Pebble Media penguin relaxing in an oversized orange beanbag",
      width: 1000,
      height: 667,
      aspect: "1000:667",
      ready: true,
      crop: "full",
      notes:
        "Same character as the Hero as display-sized WebP (original PNG retained). True transparent background. Keep object-fit contain; do not crop the face or beanbag.",
    },
    services: {
      src: "/assets/mascot/services-penguin.svg",
      alt: "Pebble Media penguin peeking into the services section",
      width: 800,
      height: 800,
      aspect: "1:1",
      ready: false,
      notes:
        "Same character, head-and-shoulders peek from the lower-right edge. Transparent PNG/WebP.",
    },
    brands: {
      src: "/assets/mascot/brands-penguin.svg",
      alt: "Pebble Media penguin peeking into the brands section",
      width: 800,
      height: 800,
      aspect: "1:1",
      ready: false,
      notes:
        "Same character, playful peek from the right edge. Transparent PNG/WebP.",
    },
    contact: {
      src: "/assets/mascot/pebble-penguin-contact.webp",
      alt: "Pebble Media penguin winking with headphones and a clipboard that says Have a Project? Let's Talk",
      width: 1024,
      height: 682,
      aspect: "1024:682",
      ready: true,
      crop: "full",
      notes:
        "Approved Contact mascot as display-sized WebP (original PNG retained). Transparent background. Clipboard and headphones must stay readable.",
    },
  },
  journal: {
    mug: {
      src: "/assets/journal/studio-mug.svg",
      alt: "Pebble Media mug on a studio desk",
      width: 1000,
      height: 1250,
      aspect: "4:5",
      ready: false,
      notes:
        "Editorial photograph: cream Pebble mug on a creative studio desk, warm tungsten light, shallow depth of field. Photograph, not illustration.",
    },
  },
  services: {
    performanceVideo: {
      src: "/assets/services/performance-video.jpg",
      alt: "Cinema camera and monitor filming a Glow Serum product bottle on an orange studio set",
      width: 1024,
      height: 576,
      aspect: "16:9",
      ready: true,
      notes:
        "Source: Cinematic Glow Serum Camera Shoot. Card 01. Subject on the right — object-position ~72% center. Compact landscape panel.",
    },
    ugcProduct: {
      src: "/assets/services/ugc-product.jpg",
      alt: "Hand holding a Radiant Face Serum bottle in warm sunlight with soft leaf shadows",
      width: 1024,
      height: 576,
      aspect: "16:9",
      ready: true,
      notes:
        "Source: Radiant Face Serum in Warm Sunlight. Card 02. Product/hand on the right — object-position ~78% center. Compact landscape panel.",
    },
    creativeTesting: {
      src: "/assets/services/creative-testing.jpg",
      alt: "Three skincare ad reel variants labeled A, B, and C with B highlighted as the winning variant on a performance bar chart",
      width: 1024,
      height: 682,
      aspect: "3:2",
      ready: true,
      notes:
        "Source: Skincare Reel Creative Testing Dashboard. Card 03. Centered A/B/C reels and winning chart — object-position center.",
    },
    paidMedia: {
      src: "/assets/services/paid-media-hd.webp",
      alt: "Laptop displaying an ad performance growth chart flanked by Meta Ads, Google Ads, product reel, target, and campaign toggle badges",
      width: 2048,
      height: 1364,
      aspect: "3:2",
      ready: true,
      notes:
        "Source: Ad Campaign Analytics Dashboard (dark cinematic, 2x Lanczos + sharpen HD WebP). Card 04. Centered laptop and Meta/Google badges — object-position 50% 45%.",
    },
    optimization: {
      src: "/assets/services/optimization.jpg",
      alt: "Laptop showing a Meta Ads growth dashboard with Meta and Google Ads performance charts",
      width: 1024,
      height: 576,
      aspect: "16:9",
      ready: true,
      notes:
        "Source: Meta Ads Growth Dashboard. Card 05. Laptop on the right — object-position ~68% center. Desktop horizontal split; compact stack on mobile.",
    },
  },
} satisfies Record<string, Record<string, SiteAsset>>;

export type AssetGroup = keyof typeof assets;
