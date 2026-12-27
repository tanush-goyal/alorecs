import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { contact, menu, questions } from "../../lib/content";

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
    await page.getByRole("button", { name: questions.items[0].question }).click();
    await page.waitForTimeout(300);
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
  await page.getByRole("dialog").getByRole("link", { name: menu[2].label }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: questions.heading })).toBeInViewport();
});

test("questions open one at a time by keyboard", async ({ page }) => {
  const [a, b] = questions.items;
  await expect(page.getByText(a.answer)).toBeHidden();
  await page.getByRole("button", { name: a.question }).press("Enter");
  await expect(page.getByText(a.answer)).toBeVisible();
  await page.getByRole("button", { name: b.question }).press("Space");
  await expect(page.getByText(b.answer)).toBeVisible();
  await expect(page.getByText(a.answer)).toBeHidden();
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
  for (const item of questions.items) await expect(page.getByText(item.answer)).toBeVisible();
});

test("the count-up finishes on $4,200", async ({ page }) => {
  const total = page.locator("dd").last().locator("[aria-hidden]");
  await total.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1300);
  await expect(total).toHaveText("$4,200");
});
