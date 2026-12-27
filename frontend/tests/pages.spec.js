import { test, expect } from "@playwright/test";
test.skip(
  process.env.TEST_STATIC_SITE !== "1",
  "Run against the GitHub Pages build preview.",
);

test("static Pages build supports navigation, blog, email contact, and themes without an API", async ({
  page,
  isMobile,
}) => {
  const apiRequests = [];
  const errors = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname.startsWith("/api/"))
      apiRequests.push(request.url());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("status", { name: "Loading MH Shuvo portfolio" }),
  ).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Jr. Software Engineer.",
  );
  if (isMobile)
    await page.getByRole("button", { name: "Menu", exact: true }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Portfolio", exact: true })
    .click();
  await expect(page).toHaveURL(/#\/projects$/);
  await page
    .locator(".project-card")
    .first()
    .getByRole("link", { name: "Explore the project" })
    .click();
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Tiger One",
  );
  await page.goto("/#/projects", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".project-card")).toHaveCount(8);
  await page.getByRole("searchbox", { name: "Search projects" }).fill("BashaHishab");
  await expect(page.locator(".project-card")).toHaveCount(2);
  await page.locator(".project-bashahishab-web").getByRole("link", { name: "Explore the project" }).click();
  await expect(page.getByRole("link", { name: /Open live web application/ })).toHaveAttribute("href", "https://bashahishab.asf.run/");
  const demoVideo = page.locator(".case-demo-video");
  await expect(demoVideo).toBeVisible();
  await expect(demoVideo).toHaveAttribute("controls", "");
  await expect(demoVideo.locator("source")).toHaveAttribute("src", /bashahishab-web-demo\.mp4$/);
  await expect(demoVideo).toHaveAttribute("poster", /bashahishab-web-demo-poster\.jpg$/);
  await expect.poll(() => demoVideo.evaluate((video) => video.duration), { timeout: 15000 }).toBeCloseTo(263, 0);
  await page.getByRole("navigation", { name: "Project navigation" }).getByRole("link", { name: /Next project/ }).click();
  await expect(page.getByRole("link", { name: /Download Android APK/ })).toHaveAttribute("href", "https://github.com/mdmahedihassanshuvo/BashaHishab-Mobile/releases/download/android-preview/BashaHishab.apk");
  await page.goto("/#/blog", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "No articles published yet." }),
  ).toBeVisible();
  await page.goto("/#/contact", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("link", { name: "Write an email" }),
  ).toHaveAttribute("href", "mailto:md.mahedihassanshuvo@outlook.com");
  await expect(page.getByRole("button", { name: /Send message/ })).toHaveCount(
    0,
  );
  const theme = await page.locator("html").getAttribute("data-theme");
  await page
    .getByRole("button", {
      name: `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
    })
    .click();
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", theme);
  expect(apiRequests).toEqual([]);
  expect(errors).toEqual([]);
});
