export interface Industry {
  id: string;
  name: string;
  image: string;
}

export const industries: Industry[] = [
  { id: "real-estate", name: "Real Estate", image: "/assets/industries/real-estate.svg" },
  { id: "jewellery", name: "Jewellery", image: "/assets/industries/jewellery.svg" },
  { id: "beauty", name: "Beauty", image: "/assets/industries/beauty.svg" },
  { id: "automotive", name: "Automotive", image: "/assets/industries/automotive.svg" },
  { id: "d2c", name: "D2C", image: "/assets/industries/d2c.svg" },
  { id: "tech", name: "Tech", image: "/assets/industries/tech.svg" },
  { id: "lifestyle", name: "Lifestyle", image: "/assets/industries/lifestyle.svg" },
  { id: "hospitality", name: "Hospitality", image: "/assets/industries/hospitality.svg" },
];
