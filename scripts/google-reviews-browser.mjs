import assert from "node:assert/strict";
import fs from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { chromium, expect } from "@playwright/test";

const base = process.env.QA_URL || "http://127.0.0.1:3000";
const google = "https://www.google.com/maps";
const fixture = {
  rating: 4.8,
  count: 17,
  readUrl: `${google}/place/test/reviews`,
  writeUrl: `${google}/place/test/write`,
  reviews: Array.from({ length: 5 }, (_, index) => ({
    author: `Example reviewer ${index + 1}`,
    authorUrl: `${google}/contrib/${index}`,
    photoUrl: index === 0 ? "/google-maps-attribution.svg" : null,
    rating: index === 0 ? 4 : 5,
    text: index === 1 ? null : "Test content to verify that review text, ratings and dates appear in the carousel.",
    language: "en",
    publishedAt: "2026-08-05T12:34:00Z",
    sourceUrl: `${google}/reviews/${index}`,
  })),
};

await fs.mkdir("qa/screenshots", { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
try {
  for (const [width, reducedMotion] of [[1440, "no-preference"], [768, "no-preference"], [390, "no-preference"], [375, "reduce"]]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion });
    const page = await context.newPage();
    let requests = 0;
    await page.route("**/api/google-reviews", (route) => {
      requests++;
      return route.fulfill({ json: fixture });
    });
    await page.goto(base, { waitUntil: "networkidle" });
    const section = page.locator(".testimonials-section");
    assert.equal(requests, 0, "reviews should only load on entering the viewport");
    await section.locator(".testimonial-marquee").evaluate(element => element.scrollIntoView({ behavior: "instant", block: "center" }));
    await expect(section.getByText("17 reviews", { exact: true })).toBeVisible();
    assert.equal(requests, 1);
    await expect(section.getByRole("img", { name: "Google Maps", exact: true })).toBeVisible();
    await expect(section.getByText("5 Aug 2026").first()).toBeAttached();
    await expect(section.getByText("Rating only").first()).toBeAttached();
    await expect(section.getByRole("link", { name: "Read More Reviews on Google" })).toHaveAttribute("href", fixture.readUrl);
    await expect(section.getByRole("link", { name: "Leave a Review" })).toHaveAttribute("href", fixture.writeUrl);
    assert.equal(await section.getByRole("link", { name: "View on Google Maps" }).count(), 5);
    assert.equal(await section.locator(".testimonial-sequence[aria-hidden] a:not([tabindex='-1'])").count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    const track = section.locator(".testimonial-track");

    if (reducedMotion === "no-preference") {
      assert.equal(await track.evaluate((element) => getComputedStyle(element).animationDuration), "42s");
      await section.locator(".testimonial-window").hover();
      await expect(track).toHaveCSS("animation-play-state", "paused");
      const dimensions = await track.evaluate((element) => {
        const sequences = [...element.children].map((item) => Number.parseFloat(getComputedStyle(item).width));
        const animation = element.getAnimations()[0];
        animation.currentTime = 41999;
        const offset = new DOMMatrixReadOnly(getComputedStyle(element).transform).m41;
        animation.currentTime = 0;
        return { sequences, offset };
      });
      assert.equal(dimensions.sequences[0], dimensions.sequences[1]);
      assert.ok(Math.abs(dimensions.sequences[0] + dimensions.offset) < 1);
      await section.getByRole("checkbox", { name: "Pause scrolling" }).check();
      await expect(track).toHaveCSS("animation-name", "none");
      await section.getByRole("checkbox", { name: "Pause scrolling" }).uncheck();
      await section.locator(".testimonial-window").press("Tab");
      await expect(track).toHaveCSS("animation-name", "none");
      await expect(section.getByRole("link", { name: "Example reviewer 1" })).toBeFocused();
    } else {
      await expect(track).toHaveCSS("animation-name", "none");
      await expect(section.getByRole("checkbox")).toBeHidden();
    }

    const accessibility = await new AxeBuilder({ page }).include(".testimonials-section").analyze();
    assert.deepEqual(accessibility.violations.map(({ id }) => id), []);
    await section.screenshot({ path: `qa/screenshots/google-reviews-${width}.png` });
    await context.close();
  }

  for (const [name, json, status, message] of [
    ["unavailable", { error: "not_configured" }, 503, "Google reviews are temporarily unavailable."],
    ["empty", { ...fixture, reviews: [], rating: null, count: 0 }, 200, "No Google reviews are available to display."],
    ["one review", { ...fixture, reviews: fixture.reviews.slice(0, 1), count: 1 }, 200, "1 review"],
  ]) {
    const page = await browser.newPage();
    await page.route("**/api/google-reviews", async (route) => {
      await expect(page.getByRole("status")).toHaveText("Loading Google reviews…");
      await route.fulfill({ json, status });
    });
    await page.goto(base, { waitUntil: "networkidle" });
    const section = page.locator(".testimonials-section");
    await section.locator(".testimonial-marquee").evaluate(element => element.scrollIntoView({ behavior: "instant", block: "center" }));
    await expect(section.getByText(message, { exact: true })).toBeVisible();
    await expect(section.locator(".testimonial-sequence[aria-hidden]")).toHaveCount(0);
    console.log(`Verified ${name} review state`);
    await page.close();
  }
  console.log("Verified responsive carousel, seamless loop, keyboard, reduced motion and attribution");
} finally {
  await browser.close();
}
