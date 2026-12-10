import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require(
  "C:/Users/Deskadmin/AppData/Local/npm-cache/_npx/705bc6b22212b352/node_modules/playwright",
);

const outDir = "qa/contact";
fs.mkdirSync(outDir, { recursive: true });

const viewports = [
  { name: "320x700", width: 320, height: 700 },
  { name: "390x844", width: 390, height: 844 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1366x768", width: 1366, height: 768 },
  { name: "1440x900", width: 1440, height: 900 },
];

const shotSet = new Set(["390x844", "768x1024", "1440x900"]);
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
  await page.waitForFunction(async () => {
    const img = document.querySelector("#contact img.pm-contact-image");
    if (!img) return false;
    try {
      if (!img.complete || img.naturalWidth === 0) await img.decode();
    } catch {
      /* ignore decode errors; complete check below */
    }
    return img.complete && img.naturalWidth > 0;
  }, { timeout: 20000 });
  await page.waitForTimeout(400);

  const metrics = await page.evaluate(() => {
    const section = document.querySelector("#contact");
    if (!section) return null;
    section.scrollIntoView({ block: "start" });
    const rect = section.getBoundingClientRect();
    const img = section.querySelector("img.pm-contact-image");
    const imgRect = img?.getBoundingClientRect();
    return {
      height: Math.round(rect.height),
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      imgDisplayed: imgRect
        ? `${Math.round(imgRect.width)}x${Math.round(imgRect.height)}`
        : null,
      imgBottomGap: imgRect ? Math.round(rect.bottom - imgRect.bottom) : null,
      lead: section.querySelector(".pm-contact-lead")?.textContent?.trim() ?? null,
      ctaHref: section.querySelector("a[href^='mailto:']")?.getAttribute("href") ?? null,
    };
  });

  if (shotSet.has(vp.name)) {
    await page.locator("#contact").screenshot({
      path: path.join(outDir, `contact-polish-${vp.name}.png`),
    });
    await page.screenshot({
      path: path.join(outDir, `contact-polish-viewport-${vp.name}.png`),
      fullPage: false,
    });
  }

  results.push({ ...vp, ...metrics });
  console.log(JSON.stringify(results[results.length - 1]));
  await context.close();
}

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
await page.goto("http://127.0.0.1:3100/#contact", { waitUntil: "networkidle" });
await page.waitForTimeout(500);

// Inspect what sits just above Contact under the sticky header.
const above = await page.evaluate(() => {
  const contact = document.querySelector("#contact");
  if (!contact) return null;
  const top = contact.getBoundingClientRect().top;
  const x = window.innerWidth * 0.2;
  const y = Math.max(80, top - 24);
  const el = document.elementFromPoint(x, y);
  return {
    probeY: Math.round(y),
    tag: el?.tagName ?? null,
    className: typeof el?.className === "string" ? el.className : null,
    text: el?.textContent?.trim()?.slice(0, 80) ?? null,
    closestSection: el?.closest("section")?.id ?? null,
  };
});

console.log(JSON.stringify({ above, consoleErrors }));
await context.close();
await browser.close();
fs.writeFileSync(path.join(outDir, "polish-heights.json"), JSON.stringify(results, null, 2));
