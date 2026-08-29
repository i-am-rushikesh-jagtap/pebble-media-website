export interface Client {
  name: string;
  slug: string;
  projectSlug: string;
  reel: string;
}

export const clients: Client[] = [
  {
    name: "Superyou",
    slug: "superyou",
    projectSlug: "superyou",
    reel: "/reels/superyou.m4v",
  },
  {
    name: "GoZero",
    slug: "gozero",
    projectSlug: "gozero",
    reel: "/reels/go-zero.m4v",
  },
];
