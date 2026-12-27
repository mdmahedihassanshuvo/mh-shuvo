import { test, expect } from "@playwright/test";

test("pages, assets, filters, blog, mobile menu, and resume link", async ({
  page,
  isMobile,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Jr. Software Engineer.",
  );
  const portrait = page.getByRole("img", { name: "Md Mahedi Hassan Shuvo" });
  await expect(portrait).toBeVisible();
  await expect
    .poll(() =>
      portrait.evaluate((img) => img.complete && img.naturalWidth > 0),
    )
    .toBe(true);
  await expect(
    page.getByRole("status", { name: "Loading MH Shuvo portfolio" }),
  ).toHaveCount(0);
  if (isMobile) {
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await expect(
      page.getByRole("button", { name: "Close", exact: true }),
    ).toHaveAttribute("aria-expanded", "true");
  }
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Portfolio", exact: true })
    .click();
  await expect(page.locator(".project-card")).toHaveCount(8);
  if (isMobile)
    await expect(
      page.getByRole("button", { name: "Menu", exact: true }),
    ).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("button", { name: "Mobile", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(3);
  await expect(
    page.getByRole("heading", { name: "Skyhawk", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "BashaHishab — Android", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Personal", exact: true }).click();
  await expect(page.getByRole("heading", { name: "BashaHishab — Web", exact: true })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "RentHub", exact: true }),
  ).toBeVisible();
  await page.goto("/about", { waitUntil: "domcontentloaded" });
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "Jr. Software Engineer", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("February 2025", { exact: false })).toBeVisible();
  const cv = page.getByRole("main").getByRole("link", { name: /Download CV/ });
  await expect(cv).toHaveAttribute(
    "href",
    "https://drive.google.com/file/d/1H3VmdQ4NAJXdrKwduPKn1CuN6_enuBtA/view?usp=sharing",
  );
  await expect(cv).toHaveAttribute("target", "_blank");
  await page.goto("/blog", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "No articles published yet." }),
  ).toBeVisible();
  await expect(page.locator(".blog-post-card")).toHaveCount(0);
  for (const route of [
    "/",
    "/projects",
    "/about",
    "/contact",
    "/blog",
    "/blog/field-apps",
  ]) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator('a[href="#"]')).toHaveCount(0);
  }
  await page.goto("/unknown-page", { waitUntil: "domcontentloaded" });
  await expect(page.getByText("404 / Page not found")).toBeVisible();
  await page.goto("/blog/unknown", { waitUntil: "domcontentloaded" });
  await expect(page.getByText("404 / Page not found")).toBeVisible();
  expect(errors).toEqual([]);
});

async function fillContact(page) {
  await page.goto("/contact", { waitUntil: "domcontentloaded" });
  await page.getByLabel("Your name").fill("Portfolio Browser Test");
  await page.getByLabel("Email address").fill("portfolio-test@example.com");
  await page
    .getByLabel("Subject", { exact: true })
    .fill("Automated portfolio test");
  await page
    .getByLabel("Message", { exact: true })
    .fill("Testing the real frontend and backend integration.");
}

test("contact displays API errors and retains the draft", async ({ page }) => {
  await page.route("**/api/contact/", (route) =>
    route.fulfill({
      status: 429,
      contentType: "application/json",
      body: JSON.stringify({
        message: "Please wait a minute before sending another message.",
      }),
    }),
  );
  await fillContact(page);
  await page
    .getByRole("button", { name: "Send message", exact: false })
    .click();
  await expect(page.getByRole("alert")).toContainText("Please wait a minute");
  await expect(page.getByLabel("Your name")).toHaveValue(
    "Portfolio Browser Test",
  );
  await expect(
    page.getByRole("button", { name: "Send message", exact: false }),
  ).toBeEnabled();
});

test("contact handles an unavailable backend", async ({ page }) => {
  await page.route("**/api/csrf/", (route) =>
    route.fulfill({
      status: 503,
      contentType: "text/html",
      body: "Unavailable",
    }),
  );
  await fillContact(page);
  await page
    .getByRole("button", { name: "Send message", exact: false })
    .click();
  await expect(page.getByRole("alert")).toContainText("email me directly");
});

test("contact submits to Django with CSRF and clears fields", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name === "mobile",
    "One real submission avoids the per-minute rate limit.",
  );
  await fillContact(page);
  const responsePromise = page.waitForResponse(
    (r) => r.url().endsWith("/api/contact/") && r.request().method() === "POST",
  );
  await page
    .getByRole("button", { name: "Send message", exact: false })
    .click();
  const response = await responsePromise;
  expect(response.status()).toBe(201);
  await expect(page.getByRole("status")).toContainText(
    "Your message has been received",
  );
  await expect(page.getByLabel("Your name")).toHaveValue("");
});
