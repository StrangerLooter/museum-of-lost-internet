import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const CORE_ROUTES = [
  "/",
  "/timeline",
  "/eras",
  "/archive",
  "/archive/geocities",
  "/archive/livejournal",
  "/archive/newgrounds",
  "/artifacts",
  "/artifacts/88x31-web-buttons",
  "/communities",
  "/discover",
  "/search?q=geocities",
  "/sources",
  "/contribute",
  "/laboratory",
  "/laboratory/geocities-area51-1998",
  "/poster",
];

test.describe("Museum of Lost Internet — E2E & WCAG 2.2 AA", () => {
  test("all core museum routes render without HTTP errors", async ({ page }) => {
    test.setTimeout(90000);
    for (const route of CORE_ROUTES) {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `Route ${route} failed`).toBeLessThan(400);
      await expect(page.locator("h1").first()).toBeVisible();
    }
  });

  test("unified search finds GeoCities and navigates to exhibit", async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const searchInput = page.locator("#hero-search");
    await searchInput.fill("GeoCities");
    await page.getByRole("button", { name: "Search Archive" }).click();

    await expect(page).toHaveURL(/\/search\?q=GeoCities/i);
    await expect(page.getByRole("heading", { name: /Lost Websites/i })).toBeVisible();
    await page.getByRole("link", { name: "GeoCities" }).first().click();

    await expect(page).toHaveURL(/\/archive\/geocities/);
    await expect(page.getByRole("heading", { name: "GeoCities" })).toBeVisible();
    await expect(page.getByText(/Wayback Machine Captures/i)).toBeVisible();
  });

  test("core 2D routes pass WCAG 2.2 AA automated axe-core scan", async ({ page }) => {
    test.setTimeout(90000);
    const routesToScan = ["/", "/timeline", "/archive", "/archive/geocities", "/discover", "/sources"];

    for (const route of routesToScan) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      );

      expect(
        seriousOrCritical,
        `WCAG 2.2 AA violations on ${route}: ${JSON.stringify(seriousOrCritical, null, 2)}`
      ).toEqual([]);
    }
  });

  test("reconstruction lab enforces sandbox without allow-same-origin", async ({ page }) => {
    await page.goto("/laboratory/geocities-area51-1998", { waitUntil: "domcontentloaded" });
    const iframe = page.locator("iframe");
    await expect(iframe).toBeVisible();
    const sandbox = await iframe.getAttribute("sandbox");
    expect(sandbox).toContain("allow-scripts");
    expect(sandbox).not.toContain("allow-same-origin");
  });

  test("artifact assemblage detail page passes WCAG 2.2 AA and renders dossier", async ({ page }) => {
    await page.goto("/artifacts/88x31-web-buttons", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1, name: /88×31 Pixel Web Badges/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /Download JSON/i })).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const seriousOrCritical = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );
    expect(seriousOrCritical).toEqual([]);
  });
});
