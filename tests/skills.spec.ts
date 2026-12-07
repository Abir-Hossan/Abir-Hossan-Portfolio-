import { expect, test } from "@playwright/test";

test("category tabs and card arrows filter the showcase and support keyboard navigation", async ({ page }) => {
  await page.goto("/#skills");
  const skills = page.getByRole("region", { name: "Technologies I Work With" });
  const tabs = skills.getByRole("tablist");
  const rail = skills.getByRole("list", { name: "Technology carousel" });
  const categories = [
    ["All Technologies", "Frontend Development", 16],
    ["Frontend", "Frontend Development", 7],
    ["Backend / Database", "Backend & Database", 10],
    ["Tools & Workflow", "Tools & Workflow", 6],
    ["DevOps & Deployment", "DevOps & Deployment", 3],
  ] as const;

  for (const [tab, heading, count] of categories) {
    const button = tabs.getByRole("tab", { name: tab });
    await button.click();
    await expect(button).toHaveAttribute("aria-selected", "true");
    const panel = skills.getByRole("tabpanel", { name: tab });
    await expect(panel.getByRole("heading", { name: heading, exact: true })).toBeVisible();
    await expect(panel.getByRole("heading", { name: "Full-Stack Development" })).toBeVisible();
    await expect(rail.getByRole("listitem")).toHaveCount(count);
  }

  const all = tabs.getByRole("tab", { name: "All Technologies" });
  await tabs.getByRole("tab", { name: "DevOps & Deployment" }).press("ArrowRight");
  await expect(all).toBeFocused();
  await skills.getByRole("button", { name: "Filter by Backend / Database" }).click();
  await expect(tabs.getByRole("tab", { name: "Backend / Database" })).toBeFocused();
  await expect(skills.getByRole("heading", { name: "Frontend Development" })).toHaveCount(0);
  await skills.getByRole("button", { name: "Show all technologies" }).click();
  await expect(all).toBeFocused();
  await expect(skills.getByRole("tabpanel").getByRole("article")).toHaveCount(4);
});

test("the carousel scrolls and the section fits each breakpoint with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1920, 1440, 1024, 768, 640, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`/?skillsViewport=${width}#skills`);
    await page.evaluate(() => document.fonts.ready);
    const skills = page.locator("#skills");
    await expect(skills.getByRole("list", { name: "Core technologies" }).getByRole("listitem")).toHaveCount(7);
    await expect(skills.getByRole("list", { name: "Development principles" }).getByRole("listitem")).toHaveCount(4);
    await expect(skills.getByRole("button", { name: "Pause decorative animation" })).toBeHidden();
    await expect(skills.getByRole("link", { name: "View Projects" })).toHaveCount(0);
    await expect(skills.getByRole("link", { name: "GitHub Profile" })).toHaveCount(0);
    expect(await skills.evaluate((element) => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  const skills = page.locator("#skills");
  const rail = skills.getByRole("list", { name: "Technology carousel" });
  await expect(skills.getByRole("button", { name: "Previous technologies" })).toHaveCount(0);
  await expect(skills.getByRole("button", { name: "Next technologies" })).toHaveCount(0);
  await expect(skills.getByRole("button", { name: "Pause the technology carousel" })).toHaveCount(0);
  await expect(rail).not.toHaveAttribute("data-loop");
  expect(await rail.evaluate((element) => getComputedStyle(element).scrollbarWidth)).toBe("none");
  await rail.press("ArrowRight");
  await expect.poll(() => rail.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});

test("technologies move left to right, loop, and can be paused", async ({ page }) => {
  await page.goto("/#skills");
  const skills = page.locator("#skills");
  const rail = skills.getByRole("list", { name: "Technology carousel" });
  await rail.scrollIntoViewIfNeeded();
  await expect(rail).toHaveAttribute("data-loop", "");
  const offset = () => rail.evaluate((element) => element.scrollLeft);
  const start = await offset();
  expect(start).toBeGreaterThan(0);
  await expect.poll(offset).toBeLessThan(start - 2);
  await rail.evaluate((element) => { element.scrollLeft = 1; });
  await expect.poll(offset).toBeGreaterThan(200);
  await skills.getByRole("button", { name: "Pause the technology carousel" }).click();
  await expect(skills.getByRole("button", { name: "Resume the technology carousel" })).toBeVisible();
  const stopped = await offset();
  await rail.evaluate(() => new Promise<void>((resolve) => setTimeout(resolve, 180)));
  expect(await offset()).toBe(stopped);
  await skills.getByRole("button", { name: "Resume the technology carousel" }).click();
  await expect.poll(offset).toBeLessThan(stopped - 2);
});

test("decorative motion can be paused and resumed", async ({ page }) => {
  await page.goto("/#skills");
  const pause = page.getByRole("button", { name: "Pause decorative animation" });
  await pause.scrollIntoViewIfNeeded();
  const presentation = page.locator("#skills [data-ambient]");
  await expect(presentation).toHaveAttribute("data-ambient", "running");
  await pause.click();
  await expect(presentation).toHaveAttribute("data-ambient", "paused");
  await page.getByRole("button", { name: "Resume decorative animation" }).press("Enter");
  await expect(presentation).toHaveAttribute("data-ambient", "running");
});
