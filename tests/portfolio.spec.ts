import { expect, test } from "@playwright/test";

test("home page exposes the current portfolio sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Abir Hossan/ })).toBeVisible();
  for (const id of ["home", "about", "projects", "skills", "contact"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("list").getByRole("link")).toHaveCount(5);
  await expect(page.getByText("MY JOURNEY")).toHaveCount(0);
});

test("mobile navigation opens and closes after selecting a section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await expect(navigation).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Resume" })).toBeVisible();
  await navigation.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  await expect(navigation).toBeHidden();
  await expect(page.locator("#projects")).toBeFocused();
  await expect(page.getByRole("link", { name: "Resume" })).toBeHidden();
});

test("mobile keyboard navigation closes on Escape and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.press("Enter");
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await expect(navigation).toBeVisible();
  await navigation.getByRole("link", { name: "About" }).press("Escape");
  await expect(navigation).toBeHidden();
  await expect(toggle).toBeFocused();
});

test("signature, resume and section anchors remain available across layouts", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 640, 800, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`/?viewport=${width}#skills`);
    const header = page.getByRole("banner");
    await expect(header.getByRole("link", { name: "Abir Hossan home" })).toBeVisible();
    await expect(header.locator('nav a[href="#skills"]')).toHaveAttribute("aria-current", "location");
    if (width <= 960) await header.getByRole("button", { name: "Open menu" }).click();
    await expect(header.getByRole("link", { name: "Resume" })).toHaveAttribute("download", "Abir_Hossan_Resume.pdf");
    const overflowing = await page.locator("main [id]:is(#home, #about, #projects, #skills, #contact), header, body > footer")
      .evaluateAll((sections) => sections.filter((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.left < -1 || bounds.right > innerWidth + 1 || section.scrollWidth > section.clientWidth + 2;
      }).map((section) => section.id || section.tagName));
    expect(overflowing).toEqual([]);
  }
});

test("navbar stays translucent on scroll and serves the updated resume on desktop and mobile", async ({ page }) => {
  const issues: string[] = [];
  page.on("pageerror", (error) => issues.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "warning" || message.type() === "error") issues.push(message.text());
  });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`/?resumeViewport=${width}`);
    const header = page.getByRole("banner");
    const before = await header.evaluate((element) => getComputedStyle(element).backgroundColor);
    expect(before).toBe("rgba(12, 8, 31, 0.54)");
    expect(await header.evaluate((element) => getComputedStyle(element).backdropFilter)).toBe("blur(16px)");
    await page.getByRole("link", { name: "Get in touch" }).click();
    await expect(header).toHaveAttribute("data-scrolled", "");
    await expect.poll(() => header.evaluate((element) => getComputedStyle(element).backgroundColor)).toBe("rgba(12, 8, 31, 0.72)");
    if (width < 961) await header.getByRole("button", { name: "Open menu" }).click();
    const resume = header.getByRole("link", { name: "Resume" });
    await expect(resume).toHaveAttribute("href", "/resume/Abir_Hossan_Resume.pdf");
    expect(await resume.evaluate(async (link: HTMLAnchorElement) => {
      const response = await fetch(link.href);
      const bytes = new Uint8Array(await response.arrayBuffer());
      return { pdf: new TextDecoder().decode(bytes.slice(0, 5)) === "%PDF-", length: bytes.length };
    })).toEqual({ pdf: true, length: 106422 });
    const [download] = await Promise.all([page.waitForEvent("download"), resume.click()]);
    expect(download.suggestedFilename()).toBe("Abir_Hossan_Resume.pdf");
  }
  expect(issues).toEqual([]);
});

test("existing project case studies still render", async ({ page }) => {
  for (const [slug, title] of [["bazardor", "BazarDor"], ["fitlog", "FitLog"]]) {
    await page.goto(`/projects/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(title);
    await expect(page.getByRole("heading", { name: "A closer look at the product" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Source Code/ })).toBeVisible();
  }
});

test("case study gallery opens and closes with the keyboard", async ({ page }) => {
  await page.goto("/projects/bazardor");
  await page.getByRole("button", { name: /Open image/ }).first().click();
  await expect(page.getByRole("dialog", { name: "Project screenshot viewer" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("contact form validates and reports missing email configuration", async ({ page }) => {
  await page.goto("/");
  await page.locator('input[name="name"]').fill("Test User");
  await page.locator('input[name="email"]').fill("test@example.com");
  await page.locator('textarea[name="message"]').fill("This is a test message to check contact delivery.");
  await page.getByRole("button", { name: /Send Message/ }).click();
  await expect(page.getByRole("status")).toContainText(/not configured/i);
});

test("the Projects showcase links to SalonBook and the retained projects", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#projects").getByRole("heading", { name: "FitLog" })).toHaveCount(0);
  const projects = [
    { id: "salonbook", live: "https://salonbook-client-ivory.vercel.app/", repos: ["SalonBook-Client", "SalonBook-Server"] },
    { id: "bazardor", live: "https://bazar-dor-chi-gold.vercel.app/", repos: ["BazarDor"] },
    { id: "studiospace", live: "https://studio-space-sepia.vercel.app/", repos: ["StudioSpace"] },
  ];
  for (const { id, live, repos } of projects) {
    const card = page.locator(`#project-${id}`);
    await expect(card.getByRole("link", { name: /case study/i })).toHaveAttribute("href", `/projects/${id}`);
    await expect(card.getByRole("link", { name: "Live demo", exact: true })).toHaveAttribute("href", live);
    for (const repo of repos) {
      await expect(card.locator(`a[href="https://github.com/Abir-Hossan/${repo}"]`).first()).toBeVisible();
    }
  }
});

for (const [slug, title] of [["salonbook", "SalonBook"], ["studiospace", "StudioSpace"]]) {
  test(`${title} case study opens with the keyboard and links back to Projects`, async ({ page }) => {
    await page.goto("/#projects");
    const caseStudy = page.locator(`#project-${slug}`).getByRole("link", { name: /case study/i });
    await caseStudy.press("Enter");
    await expect(page).toHaveURL(new RegExp(`/projects/${slug}$`));
    await expect(page).toHaveTitle(new RegExp(`${title} Case Study`));
    await expect(page.getByRole("heading", { name: `${title}.`, exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Technical implementation" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Technology stack" })).toBeVisible();
    await page.getByRole("link", { name: "Back to Featured Projects" }).press("Enter");
    await expect(page).toHaveURL(/\/#projects$/);
  });
}

for (const [slug, title] of [["salonbook", "SalonBook"], ["studiospace", "StudioSpace"]]) {
  test(`${title} case study images load and fit the viewport`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [1280, 820, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/projects/${slug}`);
      const images = page.locator("figure img");
      await expect(images).toHaveCount(3);
      for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((element) => (
          element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0
        ))).toBe(true);
        const box = await image.boundingBox();
        expect(box).not.toBeNull();
        expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1);
      }
      expect(await page.locator("main").evaluate((element) => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    }
  });
}

test("Projects bento layout fits desktop, tablet, and mobile in reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1280, 820, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#projects");
    const feature = page.locator("#project-salonbook");
    const market = page.locator("#project-bazardor");
    const studio = page.locator("#project-studiospace");
    const [a, b, c] = await Promise.all([feature.boundingBox(), market.boundingBox(), studio.boundingBox()]);
    if (!a || !b || !c) throw new Error("A project card is missing from the layout");
    for (const card of [a, b, c]) {
      expect(card.x).toBeGreaterThanOrEqual(0);
      expect(card.x + card.width).toBeLessThanOrEqual(width + 1);
    }
    if (width >= 1024) {
      expect(a.x + a.width).toBeLessThan(b.x);
      expect(c.y).toBeGreaterThan(b.y);
    } else if (width >= 680) {
      expect(a.y + a.height).toBeLessThan(b.y);
      expect(b.x + b.width).toBeLessThan(c.x);
      expect(b.y).toBeCloseTo(c.y, 0);
    } else {
      expect(a.y + a.height).toBeLessThan(b.y);
      expect(b.y + b.height).toBeLessThan(c.y);
    }
    await feature.hover();
    await expect.poll(() => feature.evaluate((card) => getComputedStyle(card).transform)).toBe("none");
    expect(await page.locator("#projects").evaluate((section) => section.scrollWidth <= section.clientWidth + 1)).toBe(true);
    await expect(feature.getByRole("link", { name: "View SalonBook case study" })).toBeVisible();
    await expect.poll(() => feature.locator("img").first().evaluate((image) => (
      image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0
    ))).toBe(true);
  }
});
