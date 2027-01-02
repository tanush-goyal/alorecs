import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { contact, services, steps } from "../../lib/content";

// The test build uses this address. Every request to it is intercepted.
const ENDPOINT = "https://forms.example/test";

async function fill(page: Page) {
  await page.getByLabel(contact.labels.name).fill("Sam Lee");
  await page.getByLabel(contact.labels.email).fill("sam@example.com");
  await page.getByLabel(contact.labels.business).fill("Lee's Bakery");
  await page.getByLabel(contact.labels.message).fill("My books are behind.");
}
const send = (page: Page) => page.getByRole("button", { name: contact.send });

test.beforeEach(async ({ page }) => {
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(e.message));
  page.on("response", (r) => {
    if (r.status() === 404) problems.push(`404 ${r.url()}`);
  });
  await page.goto("./");
  await page.waitForLoadState("networkidle");
  expect(problems).toEqual([]);
});

test.describe("enquiry form", () => {
  test("shows what's missing and selects the first problem", async ({ page }) => {
    await send(page).click();
    for (const key of ["name", "email", "business", "message"] as const) {
      await expect(page.getByLabel(contact.labels[key])).toHaveAccessibleDescription(contact.errors[key]);
    }
    await expect(page.getByLabel(contact.labels.name)).toBeFocused();
    await page.getByLabel(contact.labels.name).fill("Sam");
    await expect(page.getByText(contact.errors.name)).toHaveCount(0);
  });

  test("sends once on a double press, then thanks the visitor", async ({ page }) => {
    const bodies: string[] = [];
    await page.route(ENDPOINT, async (route) => {
      if (route.request().method() === "POST") bodies.push(route.request().postData() ?? "");
      await new Promise((r) => setTimeout(r, 400));
      await route.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" }, json: { ok: true } });
    });
    await fill(page);
    await send(page).dblclick();
    await expect(page.getByRole("button", { name: contact.sending })).toBeDisabled();
    await expect(page.getByRole("heading", { name: contact.sentTitle })).toBeFocused();
    expect(bodies).toHaveLength(1);
    expect(JSON.parse(bodies[0])).toMatchObject({ name: "Sam Lee", email: "sam@example.com", business: "Lee's Bakery" });
  });

  test("keeps everything typed when sending fails, and can try again", async ({ page }) => {
    await page.route(ENDPOINT, (route) => route.abort());
    await fill(page);
    await send(page).click();
    await expect(page.getByRole("alert").filter({ hasText: contact.failed })).toBeVisible();
    await expect(page.getByLabel(contact.labels.message)).toHaveValue("My books are behind.");
    await expect(send(page)).toBeEnabled();
  });
});

for (const width of [360, 390, 640, 768, 1000, 1280, 1440]) {
  test(`fits a ${width}px screen, with controls big enough to press`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(wide).toBeLessThanOrEqual(0);
    const small = await page.locator("a:visible, button:visible, input:visible, textarea:visible").evaluateAll((els) =>
      els.filter((e) => !e.closest("[aria-hidden=true]") && e.getBoundingClientRect().height < 44).map((e) => e.outerHTML.slice(0, 80)),
    );
    expect(small).toEqual([]);
  });
}

for (const width of [390, 1280]) {
  test(`has no accessibility problems at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await send(page).click();
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
  });
}

test("phone menu opens, takes you to a section and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  const open = page.getByRole("button", { name: "Open menu" });
  await open.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await page.getByRole("dialog").getByRole("link", { name: steps.heading }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: steps.heading })).toBeInViewport();
});

test("keyboard users can skip the menu", async ({ page }) => {
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await skip.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
});

test("everything is readable without scripts", async ({ browser, baseURL }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto(baseURL!);
  await expect(page.locator("dd").last()).toContainText("$4,200");
  for (const item of services.groups.flatMap((g) => g.items)) await expect(page.getByText(item, { exact: true })).toBeVisible();
});

test("the count-up finishes on $4,200", async ({ page }) => {
  const total = page.locator("dd").last().locator("[aria-hidden]");
  await total.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1300);
  await expect(total).toHaveText("$4,200");
});

test("the form still sends when scripts don't run", async ({ browser, baseURL }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  let posted = "";
  await page.route(ENDPOINT, (route) => {
    posted = `${route.request().method()} ${route.request().postData()}`;
    return route.fulfill({ body: "ok" });
  });
  await page.goto(baseURL!);
  await send(page).press("Enter");
  expect(posted).toBe(""); // the browser asks for the missing fields
  await fill(page);
  await send(page).press("Enter");
  await expect(page).toHaveURL(ENDPOINT);
  expect(posted).toContain("POST");
  expect(posted).toContain("email=sam%40example.com");
});

test("a failed send can be tried again straight from the keyboard", async ({ page }) => {
  let tries = 0;
  await page.route(ENDPOINT, (route) => {
    if (route.request().method() === "POST") tries++;
    return route.fulfill({ status: 500, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" } });
  });
  await fill(page);
  await send(page).press("Enter");
  await expect(page.getByText(contact.failed)).toBeVisible();
  await expect(send(page)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect.poll(() => tries).toBe(2);
});

for (const size of [130, 150, 200]) {
  test(`fits a phone with text enlarged to ${size}%`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.addStyleTag({ content: `html{font-size:${size}%}` });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
    await expect(page.getByRole("button", { name: "Open menu" })).toBeInViewport({ ratio: 1 });
  });
}

test("a message that's too long says so instead of being cut", async ({ page }) => {
  await fill(page);
  await page.getByLabel(contact.labels.message).fill("a".repeat(2001));
  await send(page).click();
  await expect(page.getByText(contact.errors.messageTooLong)).toBeVisible();
  await expect(page.getByLabel(contact.labels.message)).toHaveValue("a".repeat(2001));
});

test("the footer shows the visitor's current year", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2031-06-01"));
  await page.reload();
  await expect(page.locator("footer")).toContainText("© 2031");
});

for (const width of [390, 1280]) {
  test(`menu jumps line up under the header at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.locator("footer").getByRole("link", { name: steps.heading }).click();
    await expect
      .poll(() => page.evaluate(() => document.querySelector("#how-it-works")!.getBoundingClientRect().top - document.querySelector("header")!.getBoundingClientRect().bottom))
      .toBeLessThanOrEqual(0);
  });
}

test("reduced motion shows finished states", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(page.locator("dd").last().locator("[aria-hidden]")).toHaveText("$4,200");
});

test("the menu leads to who we are", async ({ page }) => {
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Who we are" }).click();
  const about = page.getByRole("region", { name: "Who we are" });
  await expect(about.getByRole("heading")).toBeInViewport();
  await expect(about).toContainText("a CPA from California with over 25 years of experience");
});

test("shows the full firm name everywhere, never the old short one", async ({ page }) => {
  expect(await page.content()).not.toContain("Alore CS");
  await expect(page).toHaveTitle(/^Alore Consulting Services/);
  await expect(page.locator("header").getByRole("link", { name: "Alore Consulting Services" })).toBeVisible();
  await expect(page.locator("footer").getByRole("img", { name: "Alore Consulting Services" })).toBeVisible();
});

test("lists every service the firm offers", async ({ page }) => {
  const section = page.getByRole("region", { name: "Reliable Accounting & Bookkeeping Solutions for Your Business" });
  await expect(section).toContainText("Focus on growing your business while we take care of your accounting and bookkeeping needs.");
  const counts = {
    "Accounting Setup & System Implementation": 4,
    "Ongoing Bookkeeping": 5,
    "Financial Reporting & Analysis": 5,
    "Bookkeeping Cleanup & Maintenance": 4,
  };
  for (const [name, count] of Object.entries(counts)) {
    await expect(section.getByRole("list", { name }).getByRole("listitem")).toHaveCount(count);
  }
});

test("the closing section leads to the form", async ({ page }) => {
  const closing = page.getByRole("region", { name: "Your Business. Organized. Financially Clear." });
  await closing.getByRole("link", { name: "Get in touch" }).click();
  await expect(page.getByRole("heading", { name: contact.heading, exact: true })).toBeInViewport();
});

test("has no questions section or links to one", async ({ page }) => {
  await expect(page.getByText(/common questions/i)).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Questions" })).toHaveCount(0);
  // Every link within the page leads somewhere.
  const broken = await page.locator('a[href^="#"]').evaluateAll((links) =>
    links.map((a) => a.getAttribute("href")!).filter((href) => !document.querySelector(href)),
  );
  expect(broken).toEqual([]);
});

test("introduces Anupa Goyal by name and photo", async ({ page }) => {
  const about = page.getByRole("region", { name: "Who we are" });
  await expect(about).toContainText("Anupa Goyal, a CPA from California with over 25 years of experience");
  const photo = about.getByRole("img", { name: /^Anupa Goyal/ });
  await photo.scrollIntoViewIfNeeded();
  await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
});
