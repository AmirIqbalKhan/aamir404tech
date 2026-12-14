import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const email = "aamiriqbalkhan001@gmail.com";
const featured = ["M&P Logistics", "BITE", "HomeFLY"];
const projects = [
  "Parti Desktop",
  "Klyro",
  ...featured,
  "TaleemX",
  "ShopAsk AI",
  "WhatsApp CMS",
  "Nexora",
  "HomeDrive",
  "Midnight Koi",
  "Code-generated video",
];

for (const width of [320, 390, 768, 820, 1024, 1440]) {
  test(`featured work and archive at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    const response = await page.goto("/");
    expect(response.headers()["content-security-policy"]).toContain(
      "script-src 'self'",
    );
    await expect(page.locator("h1")).toHaveText("Aamir Iqbal");
    await expect(page.locator(".project h3")).toHaveText(featured);
    await expect(page.locator(".bio")).toContainText("UET Peshawar");
    await expect(page.getByRole("link", { name: "GitHub profile" })).toHaveAttribute(
      "href", "https://github.com/AmirIqbalKhan",
    );
    await expect(page.getByRole("link", { name: "Parti Desktop", exact: true })).toHaveAttribute("href", "/work.html#parti-desktop");
    await expect(page.getByRole("link", { name: "Klyro", exact: true })).toHaveAttribute("href", "/work.html#klyro");
    await expect(page.locator(".email-row a")).toHaveAttribute(
      "href",
      "mailto:" + email,
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.getByRole("link", { name: "See more projects" }).click();
    await expect(page).toHaveURL(/\/work\.html$/);
    await expect(page.locator("h1")).toHaveText("Project archive");
    await expect(page.locator(".project h3")).toHaveText(projects);
    await expect(page.getByRole("link", { name: "Visit Klyro" })).toHaveAttribute("href", "https://klyro-ruddy.vercel.app/");
    await expect(page.getByRole("link", { name: "View the project desk" })).toHaveAttribute("href", "/portfolio/parti-desktop.webp");
    for (const image of await page.locator(".project img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((img) => img.complete && img.naturalWidth > 0),
        )
        .toBe(true);
    }
    await expect(
      page.getByRole("link", { name: "Repository · ShopAsk AI" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/AmirIqbalKhan/wc-ai-shopping-assistant",
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.getByRole("link", { name: "Featured work" }).click();
    await expect(page).toHaveURL(/\/#work$/);
    expect(errors).toEqual([]);
  });
}

test("keyboard, article permalinks and earlier navigation URLs", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  await page.goto("/#note-interfaces");
  await expect(page.locator("#note-interfaces")).toHaveAttribute("open", "");
  await page.locator("#note-interfaces summary").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#note-interfaces")).not.toHaveAttribute(
    "open",
    "",
  );
  await page.goto("/#approach");
  await expect(page).toHaveURL(/#notes$/);
  await page.goto("/#shopask");
  await expect(page).toHaveURL(/work\.html#shopask$/);
  await expect(page.locator("#shopask")).toBeInViewport();
});

test("the hero entrance and portrait development complete", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".hero")).toHaveClass(/is-entered/);
  await page.locator(".portrait").scrollIntoViewIfNeeded();
  await expect(page.locator(".portrait")).toHaveClass(/is-done/);
});

for (const succeeds of [true, false]) {
  test(`copy reports ${succeeds ? "success" : "manual fallback"}`, async ({
    page,
  }) => {
    await page.addInitScript((success) => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          async writeText(address) {
            if (!success) throw Error("Denied");
            window.copiedAddress = address;
          },
        },
      });
    }, succeeds);
    await page.goto("/");
    await page.getByRole("button", { name: "Copy email address" }).click();
    await expect(page.getByRole("status")).toHaveText(
      succeeds
        ? "Email address copied."
        : "Select the email address above to copy it.",
    );
    if (succeeds)
      expect(await page.evaluate(() => window.copiedAddress)).toBe(email);
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("both pages and native notes work", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".project h3")).toHaveText(featured);
    await page.locator("summary").first().click();
    await expect(page.locator(".note-detail[open]")).toHaveCount(1);
    await page.getByRole("link", { name: "See more projects" }).click();
    await expect(page.locator(".project h3")).toHaveText(projects);
  });
});

test("site metadata and crawlable assets agree on the author", async ({
  page,
}) => {
  for (const route of ["/", "/work.html"]) {
    await page.goto(route);
    const schema = JSON.parse(
      await page.locator('[type="application/ld+json"]').textContent(),
    );
    expect(
      schema["@graph"].find((entity) => entity["@type"] === "Person").name,
    ).toBe("Aamir Iqbal");
  }
  for (const path of [
    "/feed.xml",
    "/sitemap.xml",
    "/llms.txt",
    "/llms-full.txt",
    "/favicon.svg",
    "/apple-touch-icon.png",
    "/og-image.png",
  ]) {
    const response = await page.request.get(path);
    expect(response.ok()).toBe(true);
    if (/xml$|txt$/.test(path))
      expect(await response.text()).toContain("Aamir Iqbal");
  }
});

for (const route of ["/", "/work.html"]) {
  test(`automated WCAG AA checks for ${route}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    if (route === "/") await page.locator("#note-stack summary").click();
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      result.violations.map((item) => [
        item.id,
        item.nodes.map((node) => node.target),
      ]),
    ).toEqual([]);
  });
}

test("the showreel loads on demand and stops when closed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const reel = page.getByRole("link", { name: /Play showreel/ });
  await expect(page.locator("video")).toHaveCount(0);
  await reel.click();
  const video = page.getByRole("dialog").locator("video");
  await expect.poll(() => video.evaluate((v) => v.currentTime)).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(page.locator("video[src]")).toHaveCount(0);
  await expect(reel).toBeFocused();
});

test("motion gallery loads only the selected cut and restores the gallery on Back", async ({ page }) => {
  const media = new Set();
  page.on("request", request => {
    if (request.url().endsWith(".mp4")) media.add(new URL(request.url()).pathname);
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#motion");
  await page.getByRole("button", { name: /View all .* films/ }).click();
  await expect(page.locator(".film-link:visible")).toHaveCount(24);
  expect(media.size).toBe(0);
  const card = page.locator(".film-link").filter({ hasText: "Moeen Ahmad" });
  await card.click();
  const video = page.getByRole("dialog").locator("video");
  await expect.poll(() => video.evaluate(v => v.videoHeight)).toBe(1280);
  await page.getByRole("link", { name: /Landscape/ }).click();
  await expect.poll(() => video.evaluate(v => v.videoWidth)).toBe(1280);
  await expect.poll(() => video.evaluate(v => v.currentTime)).toBeGreaterThan(0);
  expect([...media]).toEqual(["/portfolio/motion/moeen-ahmad.mp4", "/portfolio/motion/moeen-ahmad-wide.mp4"]);
  await page.goBack();
  await expect(page).toHaveURL(/#motion$/);
  await expect(page.locator("video")).toHaveCount(0);
  await expect(card).toBeFocused();
});
