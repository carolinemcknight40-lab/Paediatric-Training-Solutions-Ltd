import assert from "node:assert/strict";
import { chromium } from "@playwright/test";

const base = process.env.QA_URL || "http://127.0.0.1:3000";
const canonical = process.env.SITE_URL || "https://www.paediatrictrainingsolutions.co.uk";
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  const page = await browser.newPage();
  const get = async path => {
    const response = await page.request.get(new URL(path, base).href);
    assert.equal(response.status(), 200, path);
    return response;
  };
  const robots = await (await get("/robots.txt")).text();
  assert.match(robots, /Allow: \/\s/);
  assert.ok(robots.includes("Sitemap: " + new URL("/sitemap.xml", canonical).href));
  const sitemap = await (await get("/sitemap.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  assert.equal(new Set(urls).size, urls.length);
  const titles = new Set(), descriptions = new Set();
  let courses = 0;
  for (const url of urls) {
    assert.equal(new URL(url).origin, new URL(canonical).origin);
    const path = new URL(url).pathname;
    const response = await get(path);
    assert.doesNotMatch(response.headers()["x-robots-tag"] || "", /noindex|nofollow/i);
    const markup = await response.text();
    const meta = await page.evaluate(html => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const tag = key => doc.querySelector(`meta[name="${key}"],meta[property="${key}"]`)?.content;
      return {
        title: doc.title, description: tag("description"), robots: tag("robots"),
        canonical: doc.querySelector('link[rel="canonical"]')?.href,
        og: tag("og:url"), image: tag("og:image"), card: tag("twitter:card"),
        headings: doc.querySelectorAll("h1").length,
        schema: [...doc.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent)),
      };
    }, markup);
    assert.equal(meta.robots, "index, follow", path);
    assert.equal(new URL(meta.canonical).href, url, path);
    assert.equal(new URL(meta.og).href, url, path);
    assert.equal(meta.image, new URL("/images/branding/social-preview.png", canonical).href);
    assert.equal(meta.card, "summary_large_image");
    assert.equal(meta.headings, 1);
    assert.ok(meta.title && meta.description);
    titles.add(meta.title);
    descriptions.add(meta.description);
    assert.doesNotMatch(markup, /private review prototype|phase 1 prototype|view the original course information/i);
    if (path === "/") assert.equal(meta.schema[0]["@type"], "Organization");
    if (path.startsWith("/training/") || path === "/medication-management") {
      const course = meta.schema[0];
      assert.equal(course["@type"], "Course");
      assert.equal(course.url, url);
      assert.equal(course.provider["@type"], "Organization");
      courses++;
    }
  }
  assert.equal(titles.size, urls.length);
  assert.equal(descriptions.size, urls.length);
  assert.ok(courses > 0 && urls.length >= courses + 6);
  const image = await get("/images/branding/social-preview.png");
  assert.match(image.headers()["content-type"], /image\/png/);
  console.log("Production metadata passed", urls.length, "pages including", courses, "courses");
} finally {
  await browser.close();
}
