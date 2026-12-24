import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import assert from "node:assert/strict";

const base = process.env.QA_URL || "http://127.0.0.1:3000";
await fs.mkdir("qa/screenshots", { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const results = [];
const errors = [];
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  page.on("pageerror", (e) => errors.push(e.message));
  for (const width of [1440, 1024, 768, 390, 375]) {
    await page.setViewportSize({ width, height: width > 768 ? 1000 : 844 });
    const response = await page.goto(base, { waitUntil: "networkidle" });
    assert.equal(response.status(), 200);
    for (const image of await page.locator("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((el) =>
        el.complete && el.naturalWidth
          ? Promise.resolve()
          : new Promise((resolve, reject) => {
              el.addEventListener("load", resolve, { once: true });
              el.addEventListener("error", reject, { once: true });
            }),
      );
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    const overflow = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      viewport: innerWidth,
    }));
    assert(
      overflow.scroll <= overflow.viewport,
      `Horizontal overflow at ${width}: ${JSON.stringify(overflow)}`,
    );
    const missingImages = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter((i) => !i.complete || i.naturalWidth === 0)
          .map((i) => i.src),
      );
    assert.deepEqual(missingImages, [], `Missing images at ${width}`);
    await page.screenshot({
      path: `qa/screenshots/home-${width}.png`,
      fullPage: true,
    });
    if (width === 1440 || width === 390)
      await page.screenshot({
        path: `qa/screenshots/home-${width}-viewport.png`,
      });
    results.push(
      `Homepage ${width}px: HTTP 200, no overflow, all images loaded; screenshot saved.`,
    );
  }
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation", exact: true })
    .waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Open navigation" }).waitFor();
  assert(
    await page
      .getByRole("button", { name: "Open navigation" })
      .evaluate((el) => el === document.activeElement),
  );
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation", exact: true })
    .getByRole("link", { name: "Training Courses", exact: true })
    .click();
  await page.waitForURL("**/training");
  assert.equal(await page.getByRole("navigation", { name: "Mobile navigation" }).count(), 0);
  results.push(
    "Mobile menu: opens, Escape closes and restores focus, course navigation closes menu.",
  );
  for (const path of [
    "/about-us",
    "/training",
    "/medication-management",
    "/training/anaphylaxis",
    "/training/epilepsy-awareness",
    "/training/enteral-feeding",
    "/training/asthma-awareness",
  ]) {
    for (const width of [1440, 375]) {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(base + path, {
        waitUntil: "networkidle",
      });
      assert.equal(response.status(), 200, path);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `Overflow ${path} at ${width}`,
      );
      assert.equal(
        await page.locator("h1").count(),
        1,
        `Expected one h1 on ${path}`,
      );
      if (path === "/medication-management") {
        await page.locator("footer").scrollIntoViewIfNeeded();
        await page.waitForTimeout(400);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({
          path: `qa/screenshots/medication-${width}.png`,
          fullPage: true,
        });
      }
    }
    results.push(`${path}: desktop/mobile HTTP 200, no overflow, one h1.`);
  }
  await page.goto(base, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Send Enquiry" }).click();
  assert.equal(await page.locator(".field-error").count(), 5);
  assert.equal(
    await page.evaluate(() => document.activeElement.id),
    "firstName",
  );
  await page.getByLabel("First name").fill("Demo");
  await page.getByLabel("Last name").fill("Reviewer");
  await page.getByLabel("Email address").fill("invalid");
  await page
    .getByLabel("How can we help you?")
    .fill("Sample enquiry for prototype testing.");
  await page.getByRole("radio", { name: "No", exact: true }).check();
  await page.getByRole("button", { name: "Send Enquiry" }).click();
  assert.equal(
    await page.locator("#email-error").textContent(),
    "Please enter a valid email address.",
  );
  await page.getByLabel("Email address").fill("demo@example.test");
  await page.route("**/api/enquiry", route => route.fulfill({ status: 202, json: { accepted: true } }));
  const submissions = [];
  const requestListener = (request) => {
    if (
      !["GET", "HEAD"].includes(request.method()) &&
      !request.url().includes("/__nextjs")
    )
      submissions.push(request.url());
  };
  page.on("request", requestListener);
  await page.getByRole("button", { name: "Send Enquiry" }).click();
  await page.getByRole("heading", { name: "Enquiry sent" }).waitFor();
  await page.waitForTimeout(250);
  assert.deepEqual(
    submissions,
    [new URL("/api/enquiry", base).href],
  );
  await page.getByRole("button", { name: "Send another enquiry" }).click();
  assert.equal(await page.getByLabel("First name").inputValue(), "");
  assert.equal(await page.getByLabel("Email address").inputValue(), "");
  assert(
    await page.evaluate(
      () => localStorage.length === 0 && sessionStorage.length === 0,
    ),
  );
  results.push(
    "Enquiry form: required errors, email validation, first-error focus, one intercepted request, cleared values, no browser storage.",
  );
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base + "/medication-management", {
    waitUntil: "networkidle",
  });
  await page
    .getByRole("navigation", { name: "Course contents" })
    .getByRole("link", { name: "Practical learning" })
    .click();
  assert(new URL(page.url()).hash === "#practical");
  results.push("Medication course contents: anchor navigation works.");
  const missing = await page.goto(base + "/does-not-exist");
  assert.equal(missing.status(), 404);
  assert.deepEqual(errors, [], "Browser runtime errors");
  results.push("Custom 404 works. No browser runtime errors.");
  await fs.writeFile(
    "qa/browser-results.json",
    JSON.stringify({ base, results, errors }, null, 2),
  );
  console.log(results.join("\n"));
} finally {
  await browser.close();
}
