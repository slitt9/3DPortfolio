import { chromium } from "@playwright/test";
import { writeFile } from "node:fs/promises";
const b = await chromium.launch({ channel: "msedge", headless: true });
const p = await b.newPage({ viewport: { width: 1440, height: 1100 } });
p.on("pageerror", (e) => console.log(e.message));
await p.goto("http://127.0.0.1:5175/");
await p.locator(".desk-stage[data-ready=true]").waitFor({ timeout: 60000 });
await p.waitForTimeout(1200);
await writeFile(
  "public/desk-poster.png",
  Buffer.from(
    await p.locator("canvas").evaluate((c) => c.toDataURL().split(",")[1]),
    "base64",
  ),
);
await p.screenshot({ path: "artifacts/desk-first.png", fullPage: true });
await b.close();
