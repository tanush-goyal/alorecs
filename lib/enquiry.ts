import { contact, site } from "./content";

export type Enquiry = {
  name: string;
  email: string;
  business: string;
  phone: string;
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;
export type SendResult = "sent" | "failed" | "not-connected";

export const MESSAGE_LIMIT = 2000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!e.name.trim()) errors.name = contact.errors.name;
  if (!EMAIL.test(e.email.trim())) errors.email = contact.errors.email;
  if (!e.business.trim()) errors.business = contact.errors.business;
  if (!e.message.trim()) errors.message = contact.errors.message;
  else if (e.message.length > MESSAGE_LIMIT) errors.message = contact.errors.messageTooLong;
  return errors;
}

/** `trap` is the hidden field only bots fill in. */
export async function sendEnquiry(e: Enquiry, trap: string, endpoint?: string): Promise<SendResult> {
  if (!endpoint) return "not-connected";
  if (trap) return "failed";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: e.name.trim(),
        email: e.email.trim(),
        business: e.business.trim(),
        phone: e.phone.trim(),
        message: e.message.trim(),
        _subject: `Website enquiry for ${site.name}`,
      }),
      signal: AbortSignal.timeout(15000),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
