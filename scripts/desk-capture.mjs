import { chromium } from "@playwright/test";

const b = await chromium.launch({ channel: "msedge", headless: true });
const p = await b.newPage({ viewport: { width: 1440, height: 1100 } });
p.on("pageerror", (e) => console.log(e.message));
await p.goto("http://127.0.0.1:5175/");
await p.locator(".desk-stage[data-ready=true]").waitFor({ timeout: 60000 });
await p.waitForTimeout(1200);
await p.locator("canvas").screenshot({path:"public/desk-poster.jpg",quality:88});
await p.screenshot({ path: "artifacts/desk-first.png", fullPage: true });
await b.close();
