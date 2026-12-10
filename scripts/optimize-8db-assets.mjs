import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();

async function optimizePenguin(srcRel, outRel) {
  const src = path.join(root, srcRel);
  const out = path.join(root, outRel);
  const before = (await stat(src)).size;
  await sharp(src)
    .webp({ quality: 82, alphaQuality: 90, effort: 6 })
    .toFile(out);
  const after = (await stat(out)).size;
  const meta = await sharp(out).metadata();
  console.log(
    `${outRel} ${meta.width}x${meta.height} alpha=${meta.hasAlpha} ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB (${Math.round((1 - after / before) * 100)}% smaller)`,
  );
}

async function writeOg() {
  await mkdir(path.join(root, "public/assets/branding"), { recursive: true });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f5f1e8"/>
  <circle cx="1080" cy="-40" r="280" fill="#ede7cf"/>
  <circle cx="-40" cy="680" r="260" fill="#ede7cf"/>
  <circle cx="980" cy="520" r="180" fill="#fd6732" opacity="0.92"/>
  <circle cx="1120" cy="380" r="70" fill="#111111"/>
  <rect x="72" y="72" width="56" height="6" rx="3" fill="#fd6732"/>
  <text x="72" y="160" font-family="Arial Narrow, Arial, sans-serif" font-size="42" font-weight="700" letter-spacing="8" fill="#454545">PEBBLE MEDIA</text>
  <text x="72" y="310" font-family="Arial Narrow, Arial, sans-serif" font-size="118" font-weight="800" letter-spacing="-2" fill="#111111">WE BUILD</text>
  <text x="72" y="430" font-family="Arial Narrow, Arial, sans-serif" font-size="118" font-weight="800" letter-spacing="-2" fill="#b33d12">BRANDS.</text>
  <text x="72" y="520" font-family="Arial, sans-serif" font-size="28" font-weight="500" fill="#454545">Creative advertising &amp; performance marketing</text>
</svg>`;
  const out = path.join(root, "public/assets/branding/og-default.jpg");
  await sharp(Buffer.from(svg)).jpeg({ quality: 90, mozjpeg: true }).toFile(out);
  const size = (await stat(out)).size;
  console.log(`og-default.jpg 1200x630 ${Math.round(size / 1024)}KB`);
}

await optimizePenguin(
  "public/assets/mascot/pebble-penguin-hero.png",
  "public/assets/mascot/pebble-penguin-hero.webp",
);
await optimizePenguin(
  "public/assets/mascot/pebble-penguin-about.png",
  "public/assets/mascot/pebble-penguin-about.webp",
);
await writeOg();
