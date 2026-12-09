import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { chromium, expect } from "@playwright/test";

const base = process.env.QA_URL || "http://127.0.0.1:3000";
const widths = [375, 390, 768, 820, 834, 1024, 1180, 1280, 1440];
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
await fs.mkdir("qa/screenshots", { recursive: true });

try {
  const pages = ["/", "/about-us", "/training", "/clinical-consultancy", "/contact"];
  const catalogue = await browser.newPage();
  await catalogue.goto(base + "/training");
  const routes = await catalogue.locator("#course-results article a").evaluateAll(links =>
    links.map(link => link.getAttribute("href")));
  assert.equal(routes.length, 21);
  assert.equal(new Set(routes).size, 21);
  await catalogue.close();

  async function checkViewport(width) {
    const context = await browser.newContext({
      viewport: { width, height: width >= 1024 ? 820 : 920 },
      hasTouch: width <= 1180,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const route of [...pages, ...routes]) {
      const response = await page.goto(base + route, { waitUntil: "domcontentloaded" });
      assert.equal(response.status(), 200, route);
      const heading = page.getByRole("heading", { level: 1 });
      await expect(heading).toHaveCount(1);
      await expect(heading).toBeVisible();
      const header = page.locator("body > header");
      const [navBox, headingBox] = await Promise.all([header.boundingBox(), heading.boundingBox()]);
      assert.ok(navBox.y + navBox.height <= headingBox.y + 1, `${route} header overlap at ${width}`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, `${route} overflow`);
      if (route === "/") {
        await expect(page.locator("main h2")).toHaveText([
          "Clinical Training",
          "Healthcare Consultancy",
          "Explore Our Training",
          "28+ years in nursing and clinical leadership",
          "Clinical Competency Assessments",
          "Train-the-Trainer Enquiries",
          "Bespoke Training",
          "Client Testimonials & Google Reviews",
          "Discuss your training or consultancy needs",
          "Contact Us",
        ]);
        await expect(page.locator("footer").getByRole("heading", { name: "Discuss your training or consultancy needs" })).toHaveCount(0);
        const training = page.locator("#training");
        await expect(training.getByRole("heading", { level: 3 })).toHaveText([
          "Complex care and clinical procedures",
          "Medication safety and emergency response",
          "Safeguarding and professional practice",
          "Communication, inclusion and transitions",
        ]);
        await expect(training.getByRole("link")).toHaveCount(1);
        await expect(training.getByRole("link", { name: "Explore All Training Courses" })).toHaveAttribute("href", "/training");
      } else {
        await expect(page.locator("footer").getByRole("heading", { name: "Discuss your training or consultancy needs" })).toHaveCount(1);
      }
      if (pages.includes(route) || width === 390 || width === 1440) {
        for (const image of await page.locator("main img, footer img").all()) {
          await image.scrollIntoViewIfNeeded();
          await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
        }
      }
      if (route === "/training") {
        const rows = await page.locator("#course-results article").evaluateAll(cards => cards.map(card => {
          const box = card.getBoundingClientRect();
          return { top: Math.round(box.top), bottom: Math.round(box.bottom), action: Math.round(card.querySelector("a > div:last-child > span").getBoundingClientRect().bottom) };
        }));
        for (const row of rows) {
          for (const other of rows.filter(card => card.top === row.top)) {
            assert.ok(Math.abs(other.bottom - row.bottom) <= 1, "Card bottoms align");
            assert.ok(Math.abs(other.action - row.action) <= 1, "Card CTAs align");
          }
        }
        if ([390, 820, 1440].includes(width)) {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: `qa/screenshots/caroline-training-${width}.png` });
        }
        const search = page.getByRole("searchbox", { name: "Search courses" });
        await search.fill("Benedict");
        await expect(page.locator("#course-results article")).toHaveCount(1);
        await search.clear();
        await expect(page.locator("#course-results article")).toHaveCount(21);
      }
      if (route === "/" && [390, 820, 1440].includes(width)) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: `qa/screenshots/caroline-home-${width}.png` });
      }
    }

    await page.goto(base);
    const tabletMenu = width <= 1100;
    if (tabletMenu) await page.getByRole("button", { name: "Open navigation" }).click();
    const disclosure = page.getByRole("button", { name: "Training Courses options" });
    await disclosure.click();
    const bespoke = page.getByRole("link", { name: "Bespoke training", exact: false }).first();
    await expect(bespoke).toBeVisible();
    if (tabletMenu) {
      const [navBox, heroBox] = await Promise.all([
        page.locator("body > header").boundingBox(),
        page.getByRole("heading", { level: 1 }).boundingBox(),
      ]);
      assert.ok(navBox.y + navBox.height <= heroBox.y + 1, "Open touch menu remains in flow");
    }
    await bespoke.click();
    await expect(page).toHaveURL(/training#bespoke-training$/);
    const target = page.getByRole("heading", { name: "Bespoke training solutions" });
    await expect(target).toBeInViewport();
    const headerBox = await page.locator("body > header").boundingBox();
    assert.ok((await target.boundingBox()).y >= Math.max(0, headerBox.y + headerBox.height) - 1);
    assert.deepEqual(errors, []);
    await context.close();
    console.log(`${width}px: all 26 routes, navigation, search, card alignment and responsive layout passed`);
  }

  for (let index = 0; index < widths.length; index += 3) {
    await Promise.all(widths.slice(index, index + 3).map(checkViewport));
  }
} finally {
  await browser.close();
}
