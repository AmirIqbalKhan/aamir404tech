import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("rotate, pick a print, turn through projects and return to the globe", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const host = page.locator(".atlas-viewport");
  await expect(host.locator("canvas")).toBeVisible();
  await expect(page.getByRole("button", { name: "Resume globe rotation" })).toBeVisible();
  const coords = page.locator("[data-coordinates]");
  const initial = await coords.textContent();
  await host.hover();
  await page.mouse.wheel(0, 280);
  await expect(coords).not.toHaveText(initial);
  const beforeDrag = await coords.textContent();
  const rect = await host.boundingBox();
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
  await page.mouse.down();
  await page.mouse.move(rect.x + rect.width / 2 + 120, rect.y + rect.height / 2 + 40, { steps: 8 });
  await page.mouse.up();
  await expect(coords).not.toHaveText(beforeDrag);
  // The surface curves, so find a visible print through its actual pointer hit target.
  let picked = false;
  for (const y of [0.48, 0.62, 0.35, 0.76]) {
    for (const x of [0.50, 0.34, 0.69, 0.18]) {
      await page.mouse.move(rect.x + rect.width * x, rect.y + rect.height * y);
      if (await host.evaluate(el => el.classList.contains("on-print"))) {
        await page.mouse.click(rect.x + rect.width * x, rect.y + rect.height * y);
        picked = true;
        break;
      }
    }
    if (picked) break;
  }
  expect(picked).toBe(true);
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const first = await dialog.locator("h2").textContent();
  await dialog.getByRole("link", { name: "Next project" }).click();
  await expect(dialog.locator("h2")).not.toHaveText(first);
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.locator("h2")).toHaveText(first);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/\/$/);
  await host.focus();
  await page.keyboard.press("ArrowRight");
  const selected = await page.locator("[data-selected-name]").textContent();
  await page.keyboard.press("Enter");
  await expect(dialog.locator("h2")).toHaveText(selected);
});

test("the project index, profile and email brief work without WebGL", async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === "webgl2" ? null : getContext.call(this, type, ...args);
    };
  });
  await page.goto("/");
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.locator(".atlas-directory a")).toHaveCount(12);
  await dialog.getByRole("link", { name: /Klyro/ }).click();
  await expect(dialog.getByRole("link", { name: /Visit Klyro/ })).toHaveAttribute("href", "https://klyro-ruddy.vercel.app/");
  await page.reload();
  await expect(dialog.locator("h2")).toHaveText("Klyro");
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(dialog).toContainText("UET Peshawar");
  await page.goBack();
  await expect(dialog).not.toBeVisible();
  await page.getByRole("link", { name: /Start a project/ }).click();
  await expect(dialog.getByRole("textbox", { name: "Project brief" })).toBeEditable();
  const issues = await new AxeBuilder({ page }).include("dialog").withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(issues.violations).toEqual([]);
});

test("tapping a print opens the project without activating a link behind the finger", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce",
  });
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:4188/");
    await page.getByRole("link", { name: "Explore work" }).tap();
    await expect(page.locator(".is-live canvas")).toBeInViewport();
    const box = await page.locator(".atlas-viewport").boundingBox();
    // Tap several latitudes along the central meridian until a print is hit.
    for (const position of [0.48, 0.55, 0.38, 0.67]) {
      await page.touchscreen.tap(box.width / 2, box.y + box.height * position);
      if (await page.locator("dialog[open]").count()) break;
    }
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page).toHaveURL(/#atlas\/project\//);
    await page.getByRole("button", { name: "Close ×" }).tap();
    await expect(page.getByRole("dialog")).not.toBeVisible();
  } finally {
    await context.close();
  }
});
