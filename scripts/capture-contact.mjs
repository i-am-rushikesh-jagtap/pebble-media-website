import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const playwrightPath =
  "C:/Users/Deskadmin/AppData/Local/npm-cache/_npx/705bc6b22212b352/node_modules/playwright";
const { chromium } = require(playwrightPath);

const outDir = "qa/contact";
fs.mkdirSync(outDir, { recursive: true });

const viewports = [
  { name: "320x700", width: 320, height: 700 },
  { name: "390x844", width: 390, height: 844 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1366x768", width: 1366, height: 768 },
  { name: "1440x900", width: 1440, height: 900 },
];

const browser = await chromium.launch();
const results = [];

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    colorScheme: "light",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("http://127.0.0.1:3100/", { waitUntil: "networkidle" });
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.waitForFunction(() => {
    const img = document.querySelector("#contact img.pm-contact-image");
    return Boolean(img && img.complete && img.naturalWidth > 0);
  }, { timeout: 10000 });
  await page.waitForTimeout(400);

  const metrics = await page.evaluate(() => {
    const section = document.querySelector("#contact");
    if (!section) return null;
    section.scrollIntoView({ block: "start" });
    const rect = section.getBoundingClientRect();
    const overflowX = document.documentElement.scrollWidth > window.innerWidth + 1;
    const img = section.querySelector("img.pm-contact-image");
    return {
      height: Math.round(rect.height),
      width: Math.round(rect.width),
      top: Math.round(rect.top),
      overflowX,
      imgNatural: img ? `${img.naturalWidth}x${img.naturalHeight}` : null,
      imgDisplayed: img
        ? `${Math.round(img.getBoundingClientRect().width)}x${Math.round(img.getBoundingClientRect().height)}`
        : null,
      ctaHref: section.querySelector("a.pm-contact-cta, a[href^='mailto:']")?.getAttribute("href") ?? null,
    };
  });

  await page.waitForTimeout(200);
  const file = path.join(outDir, `contact-${vp.name}.png`);
  const section = page.locator("#contact");
  await section.screenshot({ path: file });

  // Also viewport shot for context
  await page.screenshot({
    path: path.join(outDir, `contact-viewport-${vp.name}.png`),
    fullPage: false,
  });

  results.push({ ...vp, ...metrics, file });
  console.log(JSON.stringify(results[results.length - 1]));
  await context.close();
}

// Anchor + console check
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
const page = await context.newPage();
const consoleErrors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") consoleErrors.push(msg.text());
});
page.on("pageerror", (err) => consoleErrors.push(String(err)));
const failed = [];
page.on("response", (res) => {
  if (res.url().includes("/assets/") && res.status() >= 400) {
    failed.push(`${res.status()} ${res.url()}`);
  }
});
await page.goto("http://127.0.0.1:3100/#contact", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
const anchor = await page.evaluate(() => {
  const section = document.querySelector("#contact");
  const rect = section?.getBoundingClientRect();
  return {
    idPresent: Boolean(section),
    visibleTop: rect ? Math.round(rect.top) : null,
    hash: location.hash,
  };
});
console.log(JSON.stringify({ anchor, consoleErrors, failed }));
await context.close();
await browser.close();

fs.writeFileSync(path.join(outDir, "heights.json"), JSON.stringify(results, null, 2));
