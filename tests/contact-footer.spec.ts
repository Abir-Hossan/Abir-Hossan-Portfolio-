import { expect, test } from "@playwright/test";

test("contact preserves entries on error and clears them after a successful retry", async ({ page }) => {
  await page.goto("/#contact");
  const form = page.getByRole("form", { name: "Send a Message" });
  const send = form.getByRole("button", { name: "Send Message" });
  let requests = 0;
  let finishResponse!: () => void;
  const pending = new Promise<void>((resolve) => { finishResponse = resolve; });

  await page.route("**/api/contact", async (route) => {
    requests += 1;
    expect(route.request().postDataJSON()).toEqual({
      name: "Test User", email: "test@example.com", message: "I would like to discuss a project.", website: "",
    });
    if (requests === 1) {
      await pending;
      await route.fulfill({ status: 502, json: { error: "Email delivery failed. Please try again later or email directly." } });
    } else {
      await route.fulfill({ status: 200, json: { ok: true } });
    }
  });

  await send.click();
  await expect(form.getByLabel("Name")).toBeFocused();
  expect(requests).toBe(0);

  await form.getByLabel("Name").fill("Test User");
  await form.getByLabel("Email").fill("test@example.com");
  await form.getByLabel("Message").fill("I would like to discuss a project.");
  await send.click();
  await expect(form.getByRole("button", { name: "Sending…" })).toBeDisabled();
  await expect(form.getByRole("status")).toHaveText("Sending your message…");
  finishResponse();
  await expect(form.getByRole("status")).toContainText("Email delivery failed");
  await expect(form.getByLabel("Name")).toHaveValue("Test User");
  expect(requests).toBe(1);
  await send.click();
  await expect(form.getByRole("status")).toContainText("Your message has been sent");
  await expect(form.getByLabel("Name")).toHaveValue("");
  expect(requests).toBe(2);
});

test("contact and footer fit the reference widths with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1440, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`/?viewport=${width}#contact`);
    const contact = page.getByRole("region", { name: /Let's Create/ });
    const footer = page.getByRole("contentinfo");
    for (const region of [contact, footer]) {
      expect(await region.evaluate((element) => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    }
    await expect(contact.locator("picture")).toHaveCount(0);
    const signature = footer.locator("picture img");
    await signature.scrollIntoViewIfNeeded();
    await expect.poll(() => signature.evaluate((img: HTMLImageElement) => img.currentSrc)).toContain("signature-still.svg");
    const identity = footer.locator("picture").locator("..");
    const role = identity.getByText("Full Stack Developer", { exact: true });
    await expect(role).toBeVisible();
    await expect(identity.getByText("Abir Hossan", { exact: true })).toHaveCount(0);
    const [logoBox, roleBox] = await Promise.all([signature.boundingBox(), role.boundingBox()]);
    expect(logoBox && roleBox && roleBox.y >= logoBox.y + logoBox.height).toBe(true);
    const form = contact.getByRole("form");
    expect(await form.evaluate((element) => getComputedStyle(element).animationName)).toBe("none");
    await expect(footer.getByText("Available for new opportunities")).toBeVisible();
  }
});

test("contact and footer use existing profiles and navigation anchors", async ({ page }) => {
  await page.goto("/#contact");
  const footer = page.getByRole("contentinfo");
  const nav = footer.getByRole("navigation", { name: "Explore" });
  for (const [name, id] of [["Home", "home"], ["About", "about"], ["Projects", "projects"], ["Skills", "skills"], ["Contact", "contact"]]) {
    await expect(nav.getByRole("link", { name })).toHaveAttribute("href", `#${id}`);
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/Abir-Hossan");
  await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/abir-hossan/");
  await expect(footer.getByRole("link", { name: "Email" })).toHaveAttribute("href", /^mailto:/);
});
