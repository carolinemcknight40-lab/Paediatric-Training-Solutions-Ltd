import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const path of ["/", "/medication-management", "/training", "/about-us"]) {
    const response = await page.goto(`http://127.0.0.1:3000${path}`, { waitUntil: "networkidle" });
    assert.equal(response.status(), 200);
    assert.equal(await page.locator("h1").count(), 1);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await page.setViewportSize({ width: 375, height: 844 });
  await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("navigation", { name: "Mobile navigation", exact: true }).waitFor();
  await page.keyboard.press("Escape");
  await page.getByLabel("First name").fill("Demo");
  await page.getByLabel("Last name").fill("Reviewer");
  await page.getByLabel("Email address").fill("demo@example.test");
  await page.getByRole("radio", { name: "No", exact: true }).check();
  await page.getByLabel("How can we help you?").fill("Sample enquiry.");
  await page.route("**/api/enquiry", route => route.fulfill({ status: 202, json: { accepted: true } }));
  const submissions = [];
  page.on("request", request => { if (request.method() === "POST") submissions.push(request.url()); });
  await page.getByRole("button", { name: "Send Enquiry" }).click();
  await page.getByRole("heading", { name: "Enquiry sent" }).waitFor();
  assert.deepEqual(submissions, ["http://127.0.0.1:3000/api/enquiry"]);
  const noJsContext = await browser.newContext({ javaScriptEnabled: false });
  const noJs = await noJsContext.newPage();
  await noJs.goto("http://127.0.0.1:3000");
  assert(await noJs.getByRole("button", { name: "Send Enquiry" }).isDisabled());
  await noJs.getByLabel("First name").fill("Demo");
  await noJs.getByLabel("First name").press("Enter");
  assert.equal(noJs.url(), "http://127.0.0.1:3000/");
  await noJsContext.close();
  assert.deepEqual(errors, []);
  const result = "Production server: homepage, medication, catalogue and founder pages return HTTP 200, one h1, no desktop overflow; mobile menu opens; hydrated form sends one mocked POST; form submission is disabled without JavaScript and Enter does not navigate; no browser runtime errors.";
  await fs.writeFile("qa/production-smoke.txt", result + "\n");
  console.log(result);
} finally {
  await browser.close();
}
