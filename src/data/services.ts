export const serviceFlow = [
  "Creative Strategy",
  "Content & Social",
  "Performance Creative",
  "Video & Production",
  "Campaigns & OOH",
  "Experiences",
];

export interface ServiceCapability {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  items: string[];
  image: string;
}

export const services: ServiceCapability[] = [
  {
    id: "creative-strategy",
    title: "Creative Strategy",
    shortTitle: "Creative Strategy",
    description:
      "Positioning, concepts, and communication systems that give every campaign a reason to exist.",
    items: [
      "Brand positioning",
      "Creative strategy",
      "Campaign planning",
      "Communication strategy",
      "Concept development",
      "Creative direction",
    ],
    image: "/assets/services/strategy.svg",
  },
  {
    id: "content-social",
    title: "Content & Social",
    shortTitle: "Content & Social",
    description:
      "Social storytelling, reels, UGC, and creator-led content that earns attention organically.",
    items: [
      "Social media content",
      "Reels",
      "Short-form video",
      "UGC",
      "Creator-led content",
      "Social storytelling",
    ],
    image: "/assets/services/content.svg",
  },
  {
    id: "performance-creative",
    title: "Performance Creative",
    shortTitle: "Performance Creative",
    description:
      "Conversion-focused creative built for Meta, Google, LinkedIn, and the platforms where growth happens.",
    items: [
      "Meta advertising",
      "Instagram advertising",
      "Performance campaigns",
      "Conversion-focused creatives",
      "Creative testing",
    ],
    image: "/assets/services/performance.svg",
  },
  {
    id: "video-production",
    title: "Video & Production",
    shortTitle: "Video & Production",
    description:
      "Brand films, TVCs, product films, and campaign content crafted for impact at every scale.",
    items: [
      "Brand films",
      "Product films",
      "Commercials",
      "Video production",
      "Reels production",
      "Post-production",
    ],
    image: "/assets/services/production.svg",
  },
  {
    id: "ooh-campaigns",
    title: "Campaigns & OOH",
    shortTitle: "Campaigns & OOH",
    description:
      "Integrated campaign concepts and outdoor creative designed to make brands impossible to miss.",
    items: [
      "OOH campaign design",
      "Outdoor creative",
      "Campaign concepts",
      "Integrated campaigns",
      "Brand activations",
    ],
    image: "/assets/services/campaigns.svg",
  },
  {
    id: "experiences",
    title: "Experiences",
    shortTitle: "Experiences",
    description:
      "Events, activations, and experiential campaigns that turn audiences into participants.",
    items: [
      "Events",
      "Brand experiences",
      "Activations",
      "Experiential campaigns",
    ],
    image: "/assets/services/experiences.svg",
  },
];
