import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import path from "node:path";
const browser = await chromium.launch({
  headless: true,
  channel: process.env.PW_BROWSER_CHANNEL || undefined,
});
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(path.resolve("public/resume.html")).href);
  await page.pdf({
    path: "public/mh-shuvo-cv.pdf",
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });
  console.log("Generated public/mh-shuvo-cv.pdf");
} finally {
  await browser.close();
}
