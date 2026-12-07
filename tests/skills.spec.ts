import { expect, test } from "@playwright/test";

const categories = [
  ["Frontend Development", "Next.js"],
  ["Backend Development", "Node.js"],
  ["Database & ORM", "PostgreSQL"],
  ["Authentication & Security", "Better Auth"],
  ["Tools & Workflow", "Git"],
] as const;

test("technology categories support pointer selection and roving keyboard focus", async ({ page }) => {
  await page.goto("/#skills");
  const skills = page.locator("#skills");
  const tabs = skills.getByRole("tablist");

  for (const [label, technology] of categories) {
    const tab = tabs.getByRole("tab", { name: label });
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    const panel = skills.getByRole("tabpanel", { name: label });
    await expect(panel.getByRole("heading", { name: technology, exact: true })).toBeVisible();
    await expect(skills.getByRole("tabpanel")).toHaveCount(1);
  }

  const frontend = tabs.getByRole("tab", { name: categories[0][0] });
  const backend = tabs.getByRole("tab", { name: categories[1][0] });
  const tools = tabs.getByRole("tab", { name: categories[4][0] });
  await tools.press("ArrowRight");
  await expect(frontend).toBeFocused();
  await frontend.press("ArrowRight");
  await expect(backend).toBeFocused();
  await backend.press("Home");
  await expect(frontend).toBeFocused();
  await frontend.press("ArrowLeft");
  await expect(tools).toBeFocused();
  await tools.press("Home");
  await frontend.press("End");
  await expect(tools).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(skills.getByRole("tabpanel")).toBeFocused();
});

test("skills showcase fits each breakpoint and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1280, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#skills");
    await page.evaluate(() => document.fonts.ready);
    const skills = page.locator("#skills");
    await expect(skills.getByRole("list", { name: "Core technologies" }).getByRole("listitem")).toHaveCount(8);
    await expect(skills.getByRole("button", { name: "Pause decorative animation" })).toBeHidden();
    const toolkit = skills.getByRole("region", { name: "The Complete Toolkit" });
    const topBefore = await toolkit.evaluate((element) => element.getBoundingClientRect().top + scrollY);
    await skills.getByRole("tab", { name: "Tools & Workflow" }).click();
    const topAfter = await toolkit.evaluate((element) => element.getBoundingClientRect().top + scrollY);
    expect(topAfter).toBeCloseTo(topBefore, 0);
    expect(await skills.evaluate((element) => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    const card = skills.getByRole("tabpanel").getByRole("listitem").first();
    await card.hover();
    const transforms = await card.evaluate((element) => [
      getComputedStyle(element).transform,
      getComputedStyle(element.firstElementChild!.firstElementChild!).transform,
    ]);
    expect(transforms).toEqual(["none", "none"]);
  }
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
