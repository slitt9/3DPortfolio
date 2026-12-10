import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

await mkdir("artifacts", { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
for (const [device, width, height] of [
  ["desktop", 1440, 1000],
  ["phone", 390, 844],
]) {
  await page.setViewportSize({ width, height });
  for (const route of ["/", "/projects", "/about", "/contact"]) {
    await page.goto(`http://127.0.0.1:5175${route}`);
    await page.evaluate(() => document.fonts.ready);
    if (route === "/" && device === "desktop") {
      await page.getByRole("button", { name: "Pause motion" }).waitFor();
      await page.getByRole("button", { name: "Pause motion" }).click();
      await page
        .locator(".home-hero")
        .screenshot({ path: "public/social-preview.png" });
    }
    for (const img of await page.locator("img").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((img) => img.decode());
    }
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({
      path: `artifacts/${device}-${route.slice(1) || "home"}.png`,
      fullPage: true,
    });
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
    )
      throw new Error(`${device} ${route}: overflow`);
  }
}
await page.goto("http://127.0.0.1:5175/");
await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
await page.addStyleTag({ content: "html { font-size: 24px; }" });
await page.screenshot({
  path: "artifacts/phone-large-text.png",
  fullPage: true,
});
console.log(JSON.stringify({ runtimeErrors: errors, screenshots: 9 }));
await browser.close();
if (errors.length) process.exitCode = 1;
