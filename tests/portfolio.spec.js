import { test, expect } from "@playwright/test";

test("homepage is readable without animation and preserves the project link restriction", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Sahil Litt.",
  );
  await expect(
    page.getByRole("link", { name: "View selected work" }),
  ).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByRole("link", { name: "View selected work" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(
    page.getByRole("heading", { name: "Souvenote", exact: true }),
  ).toBeVisible();
  await expect(page.locator('a[href*="gameofliars.com"]')).toHaveCount(0);
  await expect(page.locator('a[href=""], a[href="#"]')).toHaveCount(0);
});

test("all pages fit phone and enlarged text widths", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  for (const route of [
    "/",
    "/projects",
    "/about",
    "/contact",
    "/missing-page",
  ]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.addStyleTag({ content: "html { font-size: 32px; }" });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test("resume is a real PDF and keyboard skip link reaches content", async ({
  page,
  request,
}) => {
  const response = await request.get("/sahil-litt-resume.pdf");
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).subarray(0, 4).toString()).toBe("%PDF");
  await page.goto("/about");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await expect(
    page.getByText("May 2027", { exact: false }).first(),
  ).toBeVisible();
});

test("contact validates, handles failure, preserves the draft, and retries successfully", async ({
  page,
}) => {
  let fail = true;
  await page.route(
    "https://api.emailjs.com/api/v1.0/email/send",
    async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 250));
      await route.fulfill({
        status: fail ? 500 : 200,
        body: fail ? "Test failure" : "OK",
      });
    },
  );
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  expect(
    await page
      .getByLabel("Your name")
      .evaluate((input) => input.validity.valueMissing),
  ).toBe(true);
  await page.getByLabel("Your name").fill("Portfolio test");
  await page
    .getByLabel("Email address", { exact: true })
    .fill("test@example.com");
  await page
    .getByLabel("Message", { exact: true })
    .fill("Automated verification; requests are intercepted.");
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.getByRole("button", { name: "Sending…" })).toBeDisabled();
  await expect(page.getByRole("alert")).toContainText("could not");
  await page.screenshot({
    path: "artifacts/contact-form-error.png",
    fullPage: true,
  });
  await expect(page.getByLabel("Your name")).toHaveValue("Portfolio test");
  fail = false;
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Message sent");
  await expect(page.getByLabel("Your name")).toHaveValue("");
  await page.screenshot({
    path: "artifacts/contact-form-success.png",
    fullPage: true,
  });
});

test("footer navigation puts keyboard focus at the new page content", async ({
  page,
}) => {
  await page.goto("/about");
  await page.getByRole("link", { name: "Let’s talk" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.locator("main")).toBeFocused();
});

test("a lost WebGL context falls back without breaking the page", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".desk-stage")).toHaveAttribute(
    "data-ready",
    "true",
    {
      timeout: 30000,
    },
  );
  await page
    .locator("canvas")
    .evaluate((canvas) =>
      canvas.dispatchEvent(new Event("webglcontextlost", { cancelable: true })),
    );
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.locator(".desk-poster")).toBeVisible();
  await page.getByRole("link", { name: "View selected work" }).click();
  await expect(
    page.getByRole("heading", { name: "Souvenote", exact: true }),
  ).toBeVisible();
});

test("image failure and clipboard denial have readable recovery states", async ({
  page,
}) => {
  await page.route("**/gol.png", (route) => route.abort());
  await page.goto("/projects");
  await expect(
    page.getByText("Preview unavailable.", { exact: false }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "View Game of Liars on GitHub" }),
  ).toBeVisible();
  await page.goto("/contact");
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => Promise.reject(new Error("Denied")) },
      configurable: true,
    }),
  );
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toContainText("Could not copy");
  await expect(
    page.locator('a[href="mailto:sahillitt@hotmail.com"]').first(),
  ).toBeVisible();
});

test("desk controls expose personal content without WebGL and support keyboard navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const notebook = page.getByRole("button", {
    name: "Notebook What I’m curious about",
  });
  await notebook.focus();
  await page.keyboard.press("Enter");
  await expect(notebook).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("heading", { name: "Usually down a rabbit hole." }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Explore InvestorRadar" }).click();
  await expect(page).toHaveURL(/\/projects#investorradar$/);
  await expect(page.locator("#investorradar")).toBeFocused();
});

test("mobile desk is opt-in, rotates on drag and resets", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByRole("button", { name: "Explore in 3D" }).click();
  await expect(page.locator(".desk-stage")).toHaveAttribute(
    "data-ready",
    "true",
    { timeout: 30000 },
  );
  await page.waitForTimeout(1000);
  const canvas = page.locator("canvas");
  const initial = await canvas.evaluate((c) => c.toDataURL());
  const box = await canvas.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 70, box.y + box.height / 2, {
    steps: 8,
  });
  await page.mouse.up();
  await page.waitForTimeout(300);
  expect(await canvas.evaluate((c) => c.toDataURL())).not.toBe(initial);
  await page.getByRole("button", { name: "Reset view" }).click();
  await page.waitForTimeout(300);
  expect(await canvas.evaluate((c) => c.toDataURL())).toBe(initial);
});

test("desk objects open their matching content", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect(page.locator(".desk-stage")).toHaveAttribute(
    "data-ready",
    "true",
    { timeout: 30000 },
  );
  const box = await page.locator("canvas").boundingBox();
  await page.mouse.click(box.x + 900, box.y + 440);
  await expect(
    page.getByRole("heading", { name: "Usually down a rabbit hole." }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Notebook What I’m curious about" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.waitForTimeout(700);
  await page.evaluate(() => scrollTo(0, 0));
  await page.mouse.click(box.x + 500, box.y + 420);
  await expect(
    page.getByRole("heading", { name: "A bit about me." }),
  ).toBeVisible();
});

test("interactive mode can be exited on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Explore in 3D" }).click();
  await expect(page.locator(".desk-stage")).toHaveAttribute(
    "data-ready",
    "true",
    { timeout: 30000 },
  );
  await page.getByRole("button", { name: "Use still image" }).click();
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.locator(".desk-poster")).toBeVisible();
  await page.getByRole("button", { name: "Explore in 3D" }).click();
  await expect(page.locator(".desk-stage")).toHaveAttribute(
    "data-ready",
    "true",
    { timeout: 30000 },
  );
});
