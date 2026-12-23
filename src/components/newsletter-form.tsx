"use client";

import { useState } from "react";
import { Arrow, Check } from "./icons";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  return (
    <form
      className="mt-5"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setState("error");
        setState("done");
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      {state === "done" ? (
        <p role="status" className="flex items-center gap-2 text-sm text-emerald"><Check className="h-4 w-4" /> Thank you. Look out for the next letter.</p>
      ) : (
        <>
          <div className="flex gap-2">
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (state === "error") setState("idle"); }}
              placeholder="you@company.com"
              autoComplete="email"
              aria-invalid={state === "error"}
              aria-describedby={state === "error" ? "newsletter-err" : undefined}
              className="min-w-0 flex-1 rounded-full border border-line bg-surface px-4 py-2.5 text-sm placeholder:text-muted/70 focus:border-brass-fill focus:outline-none"
            />
            <button type="submit" aria-label="Subscribe" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary transition hover:opacity-90">
              <Arrow className="h-4 w-4" />
            </button>
          </div>
          {state === "error" && <p id="newsletter-err" role="alert" className="mt-2 text-xs text-danger">Please enter a valid email address.</p>}
        </>
      )}
    </form>
  );
}
