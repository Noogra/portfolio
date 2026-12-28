import { Resend } from "resend";
import { HONEYPOT_FIELD, parseContact } from "@/lib/contact";
import { createRateLimiter } from "@/lib/rate-limit";

const resend = new Resend(process.env.RESEND_API_KEY);
const TO     = process.env.CONTACT_EMAIL ?? "";

const MAX_BODY_CHARS = 20_000;

// 5 messages per visitor every 10 minutes
const checkRateLimit = createRateLimiter(5, 10 * 60 * 1000);

const fail = (error: string, status: number, headers?: HeadersInit) =>
  Response.json({ error }, { status, headers });

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_CHARS * 4) {
    return fail("Message is too long.", 413);
  }

  let body: unknown;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_CHARS) return fail("Message is too long.", 413);
    body = JSON.parse(raw);
  } catch {
    return fail("Invalid request.", 400);
  }

  const parsed = parseContact(body);
  if (!parsed.ok) return fail(parsed.error, 400);

  // Pretend it worked, so bots don't learn to skip the hidden field.
  if ((body as Record<string, unknown>)[HONEYPOT_FIELD]) {
    return Response.json({ ok: true });
  }

  // Vercel sets x-real-ip itself, so visitors can't spoof it in production.
  const ip = req.headers.get("x-real-ip") ?? "unknown";
  const retryAfter = checkRateLimit(ip);
  if (retryAfter > 0) {
    return fail("Too many messages. Please try again in a few minutes.", 429, {
      "Retry-After": String(retryAfter),
    });
  }

  const { name, email, message } = parsed.data;
  const { error } = await resend.emails.send({
    from:    "Portfolio Contact <onboarding@resend.dev>",
    to:      TO,
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text:    `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });

  if (error) {
    // Keep provider details in the logs, not in the visitor's browser.
    console.error("Contact email failed:", error);
    return fail("Something went wrong. Try emailing me directly.", 502);
  }

  return Response.json({ ok: true });
}
