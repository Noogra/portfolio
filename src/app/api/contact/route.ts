import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const TO     = process.env.CONTACT_EMAIL ?? "";

export async function POST(req: Request) {
  const { name, email, message } = await req.json() as {
    name: string;
    email: string;
    message: string;
  };

  if (!name || !email || !message) {
    return Response.json({ error: "Missing fields." }, { status: 400 });
  }

  const { error } = await resend.emails.send({
    from:    "Portfolio Contact <onboarding@resend.dev>",
    to:      TO,
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text:    `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json({ ok: true });
}
