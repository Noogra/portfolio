// Contact form rules, shared by the form (maxLength) and the API route.
export const CONTACT_LIMITS = { name: 100, email: 254, message: 5000 } as const;

// Hidden field that people never see. Bots that fill in every input give
// themselves away. Named so browser autofill has no reason to touch it.
export const HONEYPOT_FIELD = "fax_extension";

export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

type ParseResult =
  | { ok: true; data: ContactInput }
  | { ok: false; error: string };

const EMAIL_RE = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

export function parseContact(body: unknown): ParseResult {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "Invalid request." };
  }
  const raw = body as Record<string, unknown>;
  const text = (key: string) => {
    const value = raw[key];
    return typeof value === "string" ? value.trim() : "";
  };

  // The name goes into the email subject, so keep it on one line.
  const name    = text("name").replace(/\s+/g, " ");
  const email   = text("email");
  const message = text("message");

  if (!name || !email || !message) {
    return { ok: false, error: "Please fill in all fields." };
  }
  if (name.length > CONTACT_LIMITS.name) {
    return { ok: false, error: `Name must be under ${CONTACT_LIMITS.name} characters.` };
  }
  if (email.length > CONTACT_LIMITS.email || !EMAIL_RE.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (message.length > CONTACT_LIMITS.message) {
    return { ok: false, error: `Message must be under ${CONTACT_LIMITS.message} characters.` };
  }
  return { ok: true, data: { name, email, message } };
}
