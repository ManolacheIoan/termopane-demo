// Capturi full-page + erori de consolă. Utilizare: node scripts/screenshots.mjs <url> <dir-ieșire> [cale...]
import { chromium } from "playwright";
const [url, out, ...paths] = process.argv.slice(2);
const sizes = [["375", 375, 812, true], ["768", 768, 1024, true], ["1280", 1280, 800, false], ["1920", 1920, 1080, false]];
const browser = await chromium.launch();
for (const p of paths.length ? paths : [""]) for (const [n, w, h, mobile] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, reducedMotion: process.env.MOTION ? "no-preference" : "reduce" });
  page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && console.log(`[${n}${p}] ${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => console.log(`[${n}${p}] pageerror: ${e.message}`));
  await page.goto(url + p, { waitUntil: "networkidle" });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(700);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 0) console.log(`[${n}${p}] OVERFLOW orizontal: ${overflow}px`);
  await page.screenshot({ path: `${out}/${(p || "home").replace(/\//g, "_")}-${n}.png`, fullPage: true });
  await page.close();
}
await browser.close();
