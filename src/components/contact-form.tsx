"use client";

import { useState } from "react";
import { Arrow, Check } from "./icons";

const topics = ["Management Consulting", "Real Estate Advisory", "Growth Consulting", "Training & Coaching", "Investment Consulting", "Something else"];
type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "fail">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd) as Record<string, string>;
    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? "")) next.email = "Please enter a valid email address.";
    if ((data.message ?? "").trim().length < 20) next.message = "A few more details help us prepare (at least 20 characters).";
    setErrors(next);
    if (Object.keys(next).length) {
      (e.currentTarget.querySelector("[aria-invalid='true']") as HTMLElement | null)?.focus();
      return;
    }
    if (data.website) return setStatus("done"); // honeypot
    if (process.env.NEXT_PUBLIC_STATIC === "1") {
      // Static hosting (GitHub Pages) has no server: open the visitor's mail app instead.
      const body = `${data.message}\n\n${data.name}${data.company ? `, ${data.company}` : ""}\n${data.email}`;
      window.location.href = `mailto:hello@revagratias.example?subject=${encodeURIComponent(`${data.topic ?? "Enquiry"} - ${data.name}`)}&body=${encodeURIComponent(body)}`;
      return setStatus("done");
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setStatus(res.ok ? "done" : "fail");
    } catch {
      setStatus("fail");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl border border-line bg-surface p-10 text-center shadow-[var(--shadow)]">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald/15 text-emerald"><Check className="h-7 w-7" /></span>
        <h2 className="mt-5 font-display text-3xl">Thank you. We have your message.</h2>
        <p className="mt-3 text-muted">A partner will reply within one working day.</p>
      </div>
    );
  }

  const field = "mt-2 w-full rounded-xl border bg-bg px-4 py-3 text-base placeholder:text-muted/60 focus:border-brass-fill focus:outline-none";
  const ring = (k: keyof Errors) => (errors[k] ? "border-danger" : "border-line");

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow)] sm:p-9" aria-describedby="form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium">Full name *</label>
          <input id="name" name="name" autoComplete="name" className={`${field} ${ring("name")}`} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
          {errors.name && <p id="name-err" role="alert" className="mt-1.5 text-sm text-danger">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">Work email *</label>
          <input id="email" name="email" type="email" autoComplete="email" className={`${field} ${ring("email")}`} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
          {errors.email && <p id="email-err" role="alert" className="mt-1.5 text-sm text-danger">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="company" className="text-sm font-medium">Company</label>
          <input id="company" name="company" autoComplete="organization" className={`${field} border-line`} />
        </div>
        <div>
          <label htmlFor="topic" className="text-sm font-medium">I am interested in</label>
          <select id="topic" name="topic" defaultValue={topics[0]} className={`${field} border-line`}>
            {topics.map((t) => (<option key={t}>{t}</option>))}
          </select>
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="text-sm font-medium">How can we help? *</label>
        <textarea id="message" name="message" rows={6} className={`${field} ${ring("message")}`} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
        {errors.message && <p id="message-err" role="alert" className="mt-1.5 text-sm text-danger">{errors.message}</p>}
      </div>
      <div className="hidden" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p id="form-note" className="max-w-sm text-xs leading-relaxed text-muted">By sending this you agree to be contacted about your enquiry. We never share your details.</p>
        <button type="submit" disabled={status === "sending"} className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-on-primary transition hover:opacity-90 disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send message"} <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
        </button>
      </div>
      {status === "fail" && <p role="alert" className="mt-4 text-sm text-danger">Something went wrong. Please try again or email us directly.</p>}
    </form>
  );
}
