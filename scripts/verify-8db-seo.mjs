const paths = [
  "/",
  "/journal",
  "/journal/ugc-that-converts",
  "/journal/beyond-clicks-performance-marketing",
  "/journal/why-creative-testing-matters",
];

for (const p of paths) {
  const html = await (await fetch(`http://127.0.0.1:3100${p}`)).text();
  const c = [...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  const og = [...html.matchAll(/property="og:image" content="([^"]+)"/g)].map((m) => m[1]);
  const tw = [...html.matchAll(/name="twitter:image" content="([^"]+)"/g)].map((m) => m[1]);
  console.log(JSON.stringify({ path: p, canonical: c, og, tw }));
}

for (const asset of [
  "/assets/branding/og-default.jpg",
  "/assets/mascot/pebble-penguin-hero.webp",
  "/assets/mascot/pebble-penguin-about.webp",
  "/assets/journal/ugc-that-converts.jpg",
  "/assets/journal/beyond-clicks.jpg",
  "/assets/journal/creative-testing.jpg",
  "/robots.txt",
  "/sitemap.xml",
]) {
  const res = await fetch(`http://127.0.0.1:3100${asset}`, { method: "HEAD" });
  console.log(`${asset} -> ${res.status}`);
}
