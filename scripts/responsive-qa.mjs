/**
 * Responsive overflow QA — run: node scripts/responsive-qa.mjs
 */
import { chromium } from "playwright";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const WIDTHS = [320, 375, 390, 430, 480, 768, 834, 912, 1024, 1280, 1440, 1920];
const ROUTES = [
  "/",
  "/work",
  "/work/superyou",
  "/work/gozero",
  "/services",
  "/about",
  "/insights",
  "/insights/attention-is-earned",
  "/contact",
  "/this-page-does-not-exist",
];

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const failures = [];

  for (const route of ROUTES) {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      try {
        const res = await page.goto(`${BASE}${route}`, {
          waitUntil: "domcontentloaded",
          timeout: 15000,
        });
        const status = res?.status() ?? 0;
        if (route.includes("does-not-exist") && status !== 404) {
          failures.push({ route, width, issue: `expected 404 got ${status}` });
          continue;
        }

        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          bodyScrollWidth: document.body.scrollWidth,
        }));

        if (metrics.scrollWidth > metrics.innerWidth) {
          failures.push({ route, width, ...metrics, overflow: true });
        }
      } catch (e) {
        failures.push({ route, width, issue: String(e) });
      }
    }
  }

  await browser.close();

  const total = ROUTES.length * WIDTHS.length;
  console.log(`Tested ${total} viewport/route combinations`);

  if (failures.length === 0) {
    console.log("PASS — no horizontal overflow detected");
    process.exit(0);
  }

  console.log(`FAIL — ${failures.length} issue(s):`);
  console.log(JSON.stringify(failures, null, 2));
  process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
