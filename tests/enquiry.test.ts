import { afterEach, describe, expect, it, vi } from "vitest";
import { contact, report } from "@/lib/content";
import { sendEnquiry, validateEnquiry, type Enquiry } from "@/lib/enquiry";

const good: Enquiry = {
  name: "Sam Lee",
  email: "sam@example.com",
  business: "Lee's Bakery",
  phone: "",
  message: "My books are three months behind.",
};
const url = "https://forms.example/abc";

describe("validateEnquiry", () => {
  it("accepts a complete enquiry without a phone number", () => {
    expect(validateEnquiry(good)).toEqual({});
  });

  it("names every missing field, counting spaces as empty", () => {
    expect(validateEnquiry({ name: " ", email: "", business: "  ", phone: "", message: "\n" })).toEqual({
      name: contact.errors.name,
      email: contact.errors.email,
      business: contact.errors.business,
      message: contact.errors.message,
    });
  });

  it.each(["sam", "sam@", "@example.com", "sam@example", "sam lee@example.com"])("refuses %s as an email", (email) => {
    expect(validateEnquiry({ ...good, email }).email).toBe(contact.errors.email);
  });

  it("accepts an email with spaces around it", () => {
    expect(validateEnquiry({ ...good, email: " sam@example.com " })).toEqual({});
  });

  it("limits the message to 2,000 characters", () => {
    expect(validateEnquiry({ ...good, message: "a".repeat(2000) })).toEqual({});
    expect(validateEnquiry({ ...good, message: "a".repeat(2001) }).message).toBe(contact.errors.messageTooLong);
  });
});

describe("sendEnquiry", () => {
  afterEach(() => vi.unstubAllGlobals());
  const stub = (impl: () => Promise<unknown>) => {
    const f = vi.fn(impl);
    vi.stubGlobal("fetch", f);
    return f;
  };

  it("sends nothing when no address is set", async () => {
    const f = stub(async () => ({ ok: true }));
    expect(await sendEnquiry(good, "", undefined)).toBe("not-connected");
    expect(await sendEnquiry(good, "", "")).toBe("not-connected");
    expect(f).not.toHaveBeenCalled();
  });

  it("posts trimmed details and reports sent only when accepted", async () => {
    const f = stub(async () => ({ ok: true }));
    expect(await sendEnquiry({ ...good, name: " Sam Lee " }, "", url)).toBe("sent");
    const [to, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(to).toBe(url);
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body as string)).toMatchObject(good);
  });

  it("reports failure when refused or offline", async () => {
    stub(async () => ({ ok: false }));
    expect(await sendEnquiry(good, "", url)).toBe("failed");
    stub(async () => Promise.reject(new TypeError("offline")));
    expect(await sendEnquiry(good, "", url)).toBe("failed");
  });

  it("sends nothing, and never claims success, when the hidden field is filled", async () => {
    const f = stub(async () => ({ ok: true }));
    expect(await sendEnquiry(good, "spam", url)).toBe("failed");
    expect(f).not.toHaveBeenCalled();
  });
});

it("the sample report adds up to $4,200", () => {
  expect(report.rows.reduce((sum, r) => sum + r.amount, 0)).toBe(4200);
});
