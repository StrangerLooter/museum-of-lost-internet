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
  test("all core museum routes render without HTTP errors and serve security headers", async ({ page }) => {
    test.setTimeout(90000);
    for (const route of CORE_ROUTES) {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `Route ${route} failed`).toBeLessThan(400);
      if (route === "/") {
        const headers = response?.headers() ?? {};
        expect(headers["x-content-type-options"]).toBe("nosniff");
        expect(headers["x-frame-options"]).toBe("SAMEORIGIN");
        expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
        expect(headers["content-security-policy"]).toContain("default-src 'self'");
      }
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
    const resultHeading = page.getByRole("heading", { name: "GeoCities", exact: true });
    await expect(resultHeading).toBeVisible();
    await resultHeading.getByRole("link").click();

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

  test("reconstruction lab fails closed when cross-origin sandbox is unconfigured", async ({ page }) => {
    await page.goto("/laboratory/geocities-area51-1998", { waitUntil: "load" });
    // Fail-closed: never execute untrusted srcDoc HTML on the main origin
    await expect(page.locator("iframe")).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: /Isolated Cross-Origin Sandbox Required/i })
    ).toBeVisible();
    await page.getByRole("button", { name: /Inspect Static Markup/i }).click();
    await expect(page.locator("pre code")).toContainText("WELCOME TO AREA51");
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

  test("responsive viewports have zero horizontal overflow and keyboard skip-link works", async ({ page }) => {
    test.setTimeout(60000);
    const responsiveRoutes = ["/", "/archive", "/artifacts/88x31-web-buttons", "/poster", "/contribute"];
    await page.setViewportSize({ width: 320, height: 640 });

    for (const route of responsiveRoutes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Horizontal overflow detected at 320px on ${route}`).toBe(false);
    }

    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: /Skip to main content/i });
    await expect(skipLink).toBeFocused();
  });

  test("API endpoints reject SSRF and invalid submissions", async ({ request }) => {
    const cdxRes = await request.get("/api/archive/cdx?url=http://127.0.0.1/admin");
    expect(cdxRes.status()).toBe(400);

    const subRes = await request.post("/api/submissions", {
      data: {
        title: "Bad",
        url: "javascript:alert(1)",
        type: "NEW_ENTRY",
        eraSlug: "1996-2000-commercial-boom",
        sourceUrl: "http://169.254.169.254/latest",
        notes: "Invalid SSRF and XSS attempt.",
        contributorName: "tester",
      },
    });
    expect(subRes.status()).toBe(400);
  });

  test("Memory Trails in /discover and Internet History Atlas in /timeline work and pass WCAG 2.2 AA", async ({ page }) => {
    await page.goto("/discover", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { name: /Geographic & Chronological Journeys/i })
    ).toBeVisible();
    const markBtn = page.getByRole("button", { name: /Mark ARPANET & Pre-Web Networks as visited/i });
    await markBtn.click();
    await expect(
      page.getByRole("button", { name: /Mark ARPANET & Pre-Web Networks as unvisited/i })
    ).toHaveAttribute("aria-pressed", "true");

    const discoverAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();
    expect(
      discoverAxe.violations.filter((v) => v.impact === "critical" || v.impact === "serious")
    ).toEqual([]);

    await page.goto("/timeline", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Open History Atlas/i }).click();
    await expect(
      page.getByRole("heading", { name: /Geographic Origins of the Lost Web/i })
    ).toBeVisible();

    const timelineAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();
    expect(
      timelineAxe.violations.filter((v) => v.impact === "critical" || v.impact === "serious")
    ).toEqual([]);
  });

  test("HistoricalGallery loads verified images on /archive/google-reader and /api/media enforces auth", async ({ page, request }) => {
    await page.goto("/archive/google-reader", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { name: /Verified Visual Records/i })
    ).toBeVisible();

    const img = page.locator("section[aria-labelledby='visual-records-heading'] img").first();
    await expect(img).toBeVisible();
    const naturalWidth = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
    expect(naturalWidth).toBeGreaterThan(0);

    // Switch to second image tab
    const secondTab = page.getByRole("tab", { name: /02 ·/i });
    await secondTab.click();
    await expect(secondTab).toHaveAttribute("aria-selected", "true");

    const mediaGet = await request.get("/api/media");
    expect(mediaGet.status()).toBe(200);
    const body = await mediaGet.json();
    expect(body.health.healthy).toBe(true);

    const mediaPatch = await request.patch("/api/media", {
      data: { assetId: "media-google-reader-sunset", caption: "Unauthorized edit" },
    });
    expect([401, 403, 503]).toContain(mediaPatch.status());

    // M14 Claims & Knowledge Graph checks
    await page.goto("/archive/geocities", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: /Verified Claims & Evidence/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Documented Historical Relationships/i })).toBeVisible();

    const claimsGet = await request.get("/api/claims");
    expect(claimsGet.status()).toBe(200);
    const claimsBody = await claimsGet.json();
    expect(claimsBody.quality.healthy).toBe(true);

    const claimsPatch = await request.patch("/api/claims", {
      data: {
        claimId: "claim-geocities-1994",
        confidence: "VERIFIED_FACT",
        reasonForChange: "Unauthorized test",
        sourceUrl: "https://archive.org/details/geocities",
      },
    });
    expect([401, 403, 503]).toContain(claimsPatch.status());

    // M16 Advanced Search & Knowledge Graph checks
    const searchApi = await request.get("/api/search?q=GeoCities&type=website");
    expect(searchApi.status()).toBe(200);
    const searchJson = await searchApi.json();
    expect(searchJson.results[0].document.slug).toBe("geocities");

    const graphApi = await request.get("/api/graph?focus=geocities&depth=1");
    expect(graphApi.status()).toBe(200);
    const graphJson = await graphApi.json();
    expect(graphJson.nodes.length).toBeGreaterThanOrEqual(2);

    await page.goto("/explore/graph", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { name: /Historical Knowledge Graph/i })
    ).toBeVisible();
    const graphAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();
    expect(
      graphAxe.violations.filter((v) => v.impact === "critical" || v.impact === "serious")
    ).toEqual([]);
  });
});
