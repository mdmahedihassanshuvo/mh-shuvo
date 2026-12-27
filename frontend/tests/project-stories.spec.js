import { test, expect } from "@playwright/test";

test("project stories explain the work and support direct navigation", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/projects", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("status", { name: "Loading MH Shuvo portfolio" }),
  ).toHaveCount(0);
  await page
    .getByRole("searchbox", { name: "Search projects" })
    .fill("meal calculation");
  await expect(page.locator(".project-card")).toHaveCount(1);
  await page.getByRole("link", { name: "Explore the project" }).click();
  await expect(page).toHaveURL(/\/projects\/meal-calculation$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Meal Calculation",
  );
  await expect(
    page.getByRole("heading", {
      name: "Meal-rate and member-cost calculations",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Meal calculations and charts/ }),
  ).toHaveAttribute(
    "href",
    "https://github.com/mdmahedihassanshuvo/meal-calculation/pull/16",
  );
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "Why these features matter." }),
  ).toBeVisible();
  for (const [id, title] of [
    ["tiger-one", "Tiger One"],
    ["rcc", "RCC"],
    ["skyhawk", "Skyhawk"],
    ["sohor", "Sohor"],
    ["renthub", "RentHub"],
  ]) {
    await page.goto(`/projects/${id}`, { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(title);
    await expect(page.locator(".case-contributions section")).not.toHaveCount(
      0,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await expect(
    page.getByText("Private source repository", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Project navigation" })
    .getByRole("link", { name: /Next project/ })
    .click();
  await expect(page).toHaveURL(/\/projects\/meal-calculation$/);
  await page.goto("/projects/bashahishab-web", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("BashaHishab — Web");
  await expect(page.getByRole("link", { name: "Open live web application", exact: false })).toHaveAttribute("href", "https://bashahishab.asf.run/");
  await expect(page.locator(".case-demo-video")).toBeVisible();
  await expect(page.locator(".case-demo-video source")).toHaveAttribute("src", /bashahishab-web-demo\.mp4$/);
  await page.getByRole("navigation", { name: "Project navigation" }).getByRole("link", { name: /Next project/ }).click();
  await expect(page).toHaveURL(/\/projects\/bashahishab-mobile$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("BashaHishab — Android");
  await expect(page.locator(".case-demo-video")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /Download Android APK/ })).toHaveAttribute("href", "https://github.com/mdmahedihassanshuvo/BashaHishab-Mobile/releases/download/android-preview/BashaHishab.apk");
  await expect(page.getByText(/Android device testing and production signing are not yet verified/)).toBeVisible();
  await page.goto("/projects/does-not-exist", {
    waitUntil: "domcontentloaded",
  });
  await expect(page.getByText("404 / Page not found")).toBeVisible();
  expect(errors).toEqual([]);
});
