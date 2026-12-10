import { chromium } from "playwright";
import fs from "fs";

const out = "qa/journal";
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch();

async function shot(name, width, height, path, selector) {
  const context = await browser.newContext({
    viewport: { width, height },
    colorScheme: "light",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`http://127.0.0.1:3100${path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  if (selector) {
    const el = await page.$(selector);
    if (el) {
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await el.screenshot({ path: `${out}/${name}` });
    }
  } else {
    await page.screenshot({ path: `${out}/${name}`, fullPage: false });
  }
  await context.close();
  console.log("wrote", name);
}

await shot("8db-hero-320.png", 320, 720, "/", null);
await shot("8db-hero-390.png", 390, 844, "/", null);
await shot("8db-hero-768.png", 768, 900, "/", null);
await shot("8db-hero-1024.png", 1024, 800, "/", null);
await shot("8db-hero-1440.png", 1440, 900, "/", null);
await shot("8db-about-390.png", 390, 844, "/", "#about");
await shot("8db-about-1440.png", 1440, 900, "/", "#about");
await shot("8db-services-390.png", 390, 844, "/", "#services");
await shot("8db-services-1440.png", 1440, 900, "/", "#services");
await shot("8db-journal-1440.png", 1440, 900, "/", "#journal");
await shot("8db-journal-page-1440.png", 1440, 900, "/journal", null);
await shot("8db-article-1440.png", 1440, 900, "/journal/ugc-that-converts", null);

await browser.close();
