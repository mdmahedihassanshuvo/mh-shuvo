import { test, expect } from "@playwright/test";

test("theme persists, portfolio search works, and no demo posts appear", async ({
  page,
}) => {
  await page.goto("/projects", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("status", { name: "Loading MH Shuvo portfolio" }),
  ).toHaveCount(0);
  const initial = await page.locator("html").getAttribute("data-theme");
  const next = initial === "dark" ? "light" : "dark";
  await page.getByRole("button", { name: `Switch to ${next} mode` }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", next);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", next);
  await expect(
    page.getByRole("status", { name: "Loading MH Shuvo portfolio" }),
  ).toHaveCount(0);
  await page
    .getByRole("searchbox", { name: "Search projects" })
    .fill("Flutter");
  await expect(page.locator(".project-card")).toHaveCount(2);
  await page
    .getByRole("searchbox", { name: "Search projects" })
    .fill("nothing-matches-this");
  await expect(
    page.getByRole("heading", { name: "No matching projects." }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Show all projects", exact: true })
    .click();
  await expect(page.locator(".project-card")).toHaveCount(6);
  await expect(
    page.getByRole("region", { name: "Tiger One key contributions" }),
  ).toBeVisible();
  await page.goto("/blog", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "No articles published yet." }),
  ).toBeVisible();
  await expect(page.locator(".blog-post-card")).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("system theme and reduced motion preferences are respected", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(
    page.getByRole("status", { name: "Loading MH Shuvo portfolio" }),
  ).toBeVisible();
  const animation = await page
    .locator(".loading-monogram")
    .evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).toBe("none");
  await expect(
    page.getByRole("status", { name: "Loading MH Shuvo portfolio" }),
  ).toHaveCount(0);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("published blog layout and unavailable service handling", async ({
  page,
}) => {
  const post = {
    slug: "browser-test-only",
    title: "A real article layout",
    excerpt: "A test fixture used only in this browser test.",
    category: "Engineering",
    created_at: "2026-12-06T00:00:00Z",
    body: "First paragraph.\n\nSecond paragraph.",
  };
  await page.route("**/api/blog/", (route) =>
    route.fulfill({ json: { posts: [post] } }),
  );
  await page.route("**/api/blog/browser-test-only/", (route) =>
    route.fulfill({ json: post }),
  );
  await page.goto("/blog", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("status", { name: "Loading MH Shuvo portfolio" }),
  ).toHaveCount(0);
  await page.getByRole("link", { name: /A real article layout/ }).click();
  await expect(page.getByRole("heading", { name: post.title })).toBeVisible();
  await expect(
    page.getByText("Second paragraph.", { exact: true }),
  ).toBeVisible();
  await page.unroute("**/api/blog/");
  await page.route("**/api/blog/", (route) =>
    route.fulfill({ status: 503, json: { message: "Unavailable" } }),
  );
  await page.goto("/blog", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "The blog couldn't load." }),
  ).toBeVisible();
  await page.unroute("**/api/blog/");
  await page.route("**/api/blog/", (route) =>
    route.fulfill({ json: { posts: [] } }),
  );
  await page.getByRole("button", { name: "Try again", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "No articles published yet." }),
  ).toBeVisible();
});
