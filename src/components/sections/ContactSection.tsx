"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { CONTACT_LIMITS, HONEYPOT_FIELD } from "@/lib/contact";
import { PROFILE } from "@/lib/profile";

// ─── Social links ─────────────────────────────────────────────
const LINKS = [
  {
    label: "Email",
    value: PROFILE.contact.email,
    href:  `mailto:${PROFILE.contact.email}`,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: PROFILE.contact.github.label,
    href:  PROFILE.contact.github.url,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: PROFILE.contact.linkedin.label,
    href:  PROFILE.contact.linkedin.url,
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

// ─── Shared input class ───────────────────────────────────────
const INPUT_CLASS =
  "w-full rounded-lg border border-(--border-subtle) bg-(--bg-elevated) px-4 py-3 " +
  "font-mono text-sm text-(--text-base) placeholder:text-(--text-dim) outline-none " +
  "transition-all duration-200 focus:border-(--cyan) focus:shadow-[0_0_0_2px_var(--cyan-dim)]";

type Status = "idle" | "loading" | "success" | "error";

const GENERIC_ERROR = "Something went wrong. Try emailing me directly.";

// ─── Section ──────────────────────────────────────────────────
export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState(GENERIC_ERROR);

  const set = (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const honeypot = new FormData(e.currentTarget).get(HONEYPOT_FIELD);
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ ...form, [HONEYPOT_FIELD]: honeypot }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setErrorText(data?.error ?? GENERIC_ERROR);
        setStatus("error");
        return;
      }
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setErrorText(GENERIC_ERROR);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 lg:py-28">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <p className="mb-2 font-mono text-xs tracking-widest text-(--cyan) uppercase">
          {"// contact"}
        </p>
        <h2 className="text-3xl font-bold text-(--text-base) sm:text-4xl">
          Let&apos;s Build Something
        </h2>
      </motion.div>

      <div className="grid gap-16 lg:grid-cols-2">

        {/* Left — CTA + links */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-8"
        >
          <p className="text-(--text-muted) leading-relaxed max-w-sm">
            I&apos;m currently open to junior roles, freelance work, and interesting
            project collaborations. If you have an opportunity or just want to
            connect — my inbox is open.
          </p>

          <ul className="flex flex-col gap-4">
            {LINKS.map(({ label, value, href, icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 font-mono text-sm text-(--text-muted) transition-colors hover:text-(--cyan)"
                >
                  <span className="text-(--text-dim) transition-colors group-hover:text-(--cyan)">
                    {icon}
                  </span>
                  <span className="text-(--text-dim) select-none">{label}</span>
                  <span className="group-hover:text-(--cyan)">{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right — Form */}
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className="font-mono text-xs text-(--text-dim)">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={CONTACT_LIMITS.name}
                placeholder="Your name"
                value={form.name}
                onChange={set("name")}
                className={INPUT_CLASS}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className="font-mono text-xs text-(--text-dim)">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={CONTACT_LIMITS.email}
                placeholder="you@example.com"
                value={form.email}
                onChange={set("email")}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-message" className="font-mono text-xs text-(--text-dim)">Message</label>
            <textarea
              id="contact-message"
              name="message"
              required
              maxLength={CONTACT_LIMITS.message}
              rows={5}
              placeholder="Tell me about the opportunity or project..."
              value={form.message}
              onChange={set("message")}
              className={`${INPUT_CLASS} resize-none`}
            />
          </div>

          {/* Spam trap: hidden from people and screen readers */}
          <div className="hidden" aria-hidden="true">
            <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status === "loading" || status === "success"}
            className="mt-1 rounded-lg border border-(--cyan) bg-(--cyan-dim) px-6 py-3
                       font-mono text-sm text-(--cyan) transition-all duration-200
                       hover:bg-(--cyan) hover:text-bg-base
                       disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "loading" ? "Sending..." : status === "success" ? "Sent!" : "Send Message"}
          </button>

          {/* Feedback */}
          {status === "success" && (
            <p role="status" className="font-mono text-xs text-emerald-400">
              ✓ Message sent. I&apos;ll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="font-mono text-xs text-red-400">
              {errorText}
            </p>
          )}
        </motion.form>

      </div>
    </section>
  );
}
