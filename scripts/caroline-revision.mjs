import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createHash } from "node:crypto";
import { chromium, expect } from "@playwright/test";

const base = process.env.QA_URL || "http://127.0.0.1:3000";
const widths = [375, 390, 768, 820, 834, 1024, 1101, 1180, 1201, 1280, 1440];
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
await fs.mkdir("qa/screenshots", { recursive: true });

try {
  const pages = ["/", "/about-us", "/training", "/clinical-consultancy", "/contact", "/portfolio"];
  const catalogue = await browser.newPage();
  await catalogue.goto(base + "/training");
  const routes = await catalogue.locator("#course-results tbody a").evaluateAll(links =>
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
      const { pageCopy, metadata } = await page.evaluate(() => ({
        pageCopy: document.body.innerText,
        metadata: [...document.querySelectorAll('meta[content], script[type="application/ld+json"]')]
          .map((element) => element.getAttribute("content") ?? element.textContent).join(" "),
      }));
      assert.doesNotMatch(`${pageCopy} ${metadata}`, /\b\d+\s+(?:(?:specialist|nurse-led|clinical|training)\s+)*courses?\b/i, route);
      if (route === "/about-us") {
        await expect(page.locator("#caroline h3")).toHaveText("Caroline McKnight");
        assert.match(pageCopy, /28\+ Years of Nursing & Leadership/);
      } else {
        assert.doesNotMatch(`${pageCopy} ${metadata}`, /\b28\+?\s+years/i, route);
        if (route !== "/") assert.doesNotMatch(`${pageCopy} ${metadata}`, /\b(?:Caroline|McKnight)\b/i, route);
      }
      const header = page.locator("body > header");
      const [navBox, headingBox] = await Promise.all([header.boundingBox(), heading.boundingBox()]);
      assert.ok(navBox.y + navBox.height <= headingBox.y + 1, `${route} header overlap at ${width}`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, `${route} overflow`);
      await expect(page.locator("footer #training-enquiry-heading")).toHaveCount(1);
      if (route === "/") {
        await expect(page.locator("main h2")).toHaveText([
          "How we can help",
          "Registered Nurse (Child)",
          "Practical competency",
          "Tailored to your team",
          "Flexible delivery",
          "Building confidence. Enhancing care.",
          "Clinical Consultancy",
          "Our Values",
          /The Difference\s*Our Expertise\s*Makes/,
          "Clinical Competency Assessments",
          "Train-the-Trainer",
          "Bespoke Training",
          "Meet Our Founder & Clinical Director",
          "Discover how we can support your organisation",
          "Trusted by Professionals",
          "Contact Us",
        ]);
        const training = page.locator("#training");
        await expect(training.getByRole("heading", { level: 3 })).toHaveText([
          "Complex care and clinical procedures",
          "Medication safety and emergency response",
          "Safeguarding and professional practice",
          "Communication, inclusion and transitions",
        ]);
        await expect(training.getByRole("link")).toHaveCount(5);
        await expect(training.getByRole("link", { name: "Complex care and clinical procedures" })).toHaveAttribute("href", "/training#complex-care");
        const trainingAction = training.getByRole("link", { name: "Explore All Training Courses" });
        await expect(trainingAction).toHaveAttribute("href", "/training");
        const callToAction = await trainingAction.boundingBox();
        for (const category of await training.getByRole("heading", { level: 3 }).all()) {
          const tile = await category.boundingBox();
          const overlapX = Math.min(tile.x + tile.width, callToAction.x + callToAction.width) - Math.max(tile.x, callToAction.x);
          const overlapY = Math.min(tile.y + tile.height, callToAction.y + callToAction.height) - Math.max(tile.y, callToAction.y);
          assert.ok(overlapX <= 1 || overlapY <= 1, "Training CTA must clear every category at " + width + "px");
        }
      }
      if (pages.includes(route) || width === 390 || width === 1440) {
        for (const image of await page.locator("main img, footer img").all()) {
          if (await image.evaluate(element => element.closest("#service-track [data-copy]"))) continue;
          if (!await image.evaluate(element => element.closest("#service-track"))) await image.scrollIntoViewIfNeeded();
          await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
        }
      }
      if ([390, 820, 1440].includes(width)) {
        await page.evaluate(() => {
          window.scrollTo(0, 0);
        });
        await page.screenshot({ path: "qa/screenshots/revision-" + (route.slice(1).replaceAll("/", "-") || "home") + "-" + width + ".png", fullPage: true });
      }
      if (route === "/training") {
        await expect(page.getByRole("table")).toHaveCount(4);
        const rows = page.locator("#course-results tbody tr");
        await expect(rows).toHaveCount(21);
        const search = page.getByRole("searchbox", { name: "Search courses" });
        await search.fill("Benedict");
        await expect(rows).toHaveCount(1);
        const category = page.getByRole("combobox", { name: "Filter by category" });
        await category.selectOption("complex-care");
        await expect(rows).toHaveCount(0);
        await page.getByRole("button", { name: "Clear filters" }).click();
        await expect(rows).toHaveCount(21);
        await category.selectOption("communication");
        await expect(rows).toHaveCount(4);
        await page.getByRole("link", { name: "View Course: Communication", exact: true }).click();
        await expect(page).toHaveURL(/training\/communication-training$/);
      }
      if (route === "/portfolio") {
        const open = page.getByRole("link", { name: /Open Portfolio PDF/ });
        const pdf = await page.request.get(base + await open.getAttribute("href"));
        assert.equal(pdf.headers()["content-type"], "application/pdf");
        assert.equal(createHash("sha256").update(await pdf.body()).digest("hex"), "e4f313707326024ae82fca6a221a55779ddcdd3b0ea8f01f8b00b5e1d74182e8");
        const downloadEvent = page.waitForEvent("download");
        await page.getByRole("link", { name: "Download Training Portfolio" }).click();
        assert.equal((await downloadEvent).suggestedFilename(), "paediatric-training-solutions-portfolio.pdf");
      }
    }

    await page.goto(base);
    const track = page.locator("#service-track");
    await expect(track.getByRole("listitem")).toHaveCount(5);
    const visibleCards = await track.evaluate(element => {
      const tile = element.querySelector("ul:not([data-copy]) li");
      return Math.floor(element.clientWidth / tile.getBoundingClientRect().width);
    });
    assert.equal(visibleCards, width <= 620 ? 1 : width <= 1020 ? 2 : 3);
    await expect(page.getByRole("button", { name: "Pause carousel" })).toHaveCount(0);
    const translation = () => track.evaluate(element => {
      const transform = getComputedStyle(element.firstElementChild).transform;
      return new DOMMatrix(transform).m41;
    });
    const initial = await translation();
    for (let index = 0; index < 5; index++) await track.press("ArrowRight");
    assert.ok(Math.abs(await translation() - initial) < 1, "Loop returns to the same position");
    await track.press("ArrowRight");
    assert.ok(await translation() < initial - 100, "Next moves the carousel");
    await track.press("ArrowLeft");
    assert.ok(Math.abs(await translation() - initial) < 1, "Keyboard returns to the start");
    if (width <= 1180) {
      await track.scrollIntoViewIfNeeded();
      const session = await context.newCDPSession(page);
      const box = await track.boundingBox();
      const y = Math.round(Math.max(80, box.y + 75));
      const startX = Math.round(box.x + box.width * .8);
      await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{x: startX, y}] });
      for (let i = 1; i <= 8; i++) {
        await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{x: startX - i * 24, y}] });
      }
      await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await expect.poll(translation).toBeLessThan(initial - 65);
      await session.detach();
    }
    await page.locator("#training").getByRole("link", { name: "Complex care and clinical procedures" }).click();
    await expect(page).toHaveURL(/training#complex-care$/);
    await expect(page.locator("#complex-care-heading")).toBeInViewport();
    await page.goto(base);
    const tabletMenu = width <= 1200;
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
    console.log(`${width}px: all 27 routes, navigation, carousel, tables and PDF passed`);
  }

  for (let index = 0; index < widths.length; index += 3) {
    await Promise.all(widths.slice(index, index + 3).map(checkViewport));
  }
} finally {
  await browser.close();
}
