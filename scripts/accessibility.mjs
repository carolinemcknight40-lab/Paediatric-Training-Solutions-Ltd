import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const reports = [];
try {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      "/",
      "/training",
      "/about-us",
      "/clinical-consultancy",
      "/contact",
      "/portfolio",
      "/medication-management",
      "/training/anaphylaxis",
    ]) {
      await page.goto((process.env.QA_URL || "http://127.0.0.1:3000") + path, {
        waitUntil: "networkidle",
      });
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      reports.push({
        path,
        width,
        violations: result.violations,
        incomplete: result.incomplete.map((r) => ({
          id: r.id,
          description: r.description,
        })),
      });
      console.log(
        path,
        width,
        "violations:",
        result.violations
          .map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(",")}`)
          .join("; ") || "none",
      );
    }
  }
  await fs.writeFile(
    "qa/accessibility-results.json",
    JSON.stringify(reports, null, 2),
  );
  if (reports.some((r) => r.violations.length)) process.exitCode = 1;
} finally {
  await browser.close();
}
