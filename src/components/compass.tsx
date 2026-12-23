"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/data/services";
import { Arrow } from "./icons";

type Persona = "leader" | "owner" | "occupier" | "investor";
const personas: { id: Persona; label: string; hint: string }[] = [
  { id: "leader", label: "I lead a company", hint: "CEO, CFO, COO, founder" },
  { id: "occupier", label: "I rent or run offices", hint: "Corporate real estate, admin, facilities" },
  { id: "owner", label: "I own property", hint: "Landlord, developer, estate owner" },
  { id: "investor", label: "I deploy capital", hint: "Family office, fund, corporate investor" },
];

type Need = { id: string; label: string; slug: string; why: string };
const needs: Record<Persona, Need[]> = {
  leader: [
    { id: "slow", label: "Growth has stalled or costs are rising", slug: "management-consulting", why: "A diagnostic of your operating model usually finds the fastest savings and the slowest decisions." },
    { id: "new", label: "We want a new market or a new revenue line", slug: "growth-consulting", why: "Market entry and commercial strategy, tested against numbers before you commit." },
    { id: "people", label: "Our managers need to step up", slug: "training-and-coaching", why: "Programmes and one-to-one coaching that change how leaders decide, not just what they know." },
  ],
  occupier: [
    { id: "lease", label: "A lease is ending, or we need a new office", slug: "real-estate-advisory", why: "We map your estate, run the search and negotiate the terms, on the occupier's side of the table." },
    { id: "cost", label: "Our property cost is too high", slug: "real-estate-advisory", why: "A baseline of every lease, sqft and rupee shows what to consolidate, sublet or exit." },
    { id: "work", label: "How people work has changed", slug: "management-consulting", why: "Organisation and process design first, space second, so the estate follows the work." },
  ],
  owner: [
    { id: "vacant", label: "Vacancy is hurting my asset", slug: "real-estate-advisory", why: "Landlord advice on positioning, pricing and tenant strategy for office, retail and mixed-use estate." },
    { id: "sell", label: "I am thinking of selling or refinancing", slug: "investment-consulting", why: "Underwriting and structuring so the decision rests on returns, not on the loudest offer." },
    { id: "grow", label: "I want to build or expand a portfolio", slug: "investment-consulting", why: "Portfolio advice with the downside shown next to the upside." },
  ],
  investor: [
    { id: "deal", label: "I am looking at a specific deal", slug: "investment-consulting", why: "Independent underwriting and structuring, with the model open for you to question." },
    { id: "port", label: "My portfolio needs a rethink", slug: "investment-consulting", why: "Allocation, yield and exit scenarios across assets, in one view." },
    { id: "ops", label: "An asset or investee company underperforms", slug: "management-consulting", why: "Performance programmes for the business that sits inside the asset." },
  ],
};
const timings = [
  { id: "now", label: "Within weeks", cta: "Book a call this week" },
  { id: "soon", label: "This quarter", cta: "Plan a scoping conversation" },
  { id: "explore", label: "Just exploring", cta: "Read how we work first" },
];

/** A three-question guide that turns "which service do I need?" into one clear recommendation. */
export function Compass() {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [need, setNeed] = useState<Need | null>(null);
  const [when, setWhen] = useState<string | null>(null);
  const step = !persona ? 1 : !need ? 2 : !when ? 3 : 4;
  const svc = need ? services.find((s) => s.slug === need.slug) : undefined;
  const t = timings.find((x) => x.id === when);
  const reset = () => { setPersona(null); setNeed(null); setWhen(null); };
  const opt = (on: boolean) => `w-full rounded-2xl border p-4 text-left transition ${on ? "border-primary bg-primary text-on-primary" : "border-line bg-surface hover:border-brass-fill"}`;

  return (
    <div className="rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow)] sm:p-8" data-testid="compass">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ol className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" aria-label="Progress">
          {[1, 2, 3].map((n) => (
            <li key={n} className={`flex items-center gap-2 ${step >= n ? "text-brass" : "text-muted"}`}>
              <span className={`grid h-6 w-6 place-items-center rounded-full border text-[0.7rem] ${step > n ? "border-transparent bg-lime text-[#07150f]" : step === n ? "border-brass" : "border-line"}`}>{step > n ? "✓" : n}</span>
              {n < 3 && <span className="h-px w-6 bg-line" aria-hidden />}
            </li>
          ))}
        </ol>
        {step > 1 && <button type="button" onClick={reset} className="text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline">Start again</button>}
      </div>

      <div aria-live="polite" className="mt-6">
        {step === 1 && (
          <div>
            <h3 className="font-display text-2xl">Who are you?</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {personas.map((p) => (
                <button key={p.id} type="button" className={opt(false)} onClick={() => setPersona(p.id)}>
                  <span className="block font-semibold">{p.label}</span>
                  <span className="mt-1 block text-sm text-muted">{p.hint}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {step === 2 && persona && (
          <div>
            <h3 className="font-display text-2xl">What is the problem in front of you?</h3>
            <div className="mt-5 grid gap-3">
              {needs[persona].map((n) => (
                <button key={n.id} type="button" className={opt(false)} onClick={() => setNeed(n)}>{n.label}</button>
              ))}
            </div>
          </div>
        )}
        {step === 3 && (
          <div>
            <h3 className="font-display text-2xl">How soon does it need an answer?</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {timings.map((x) => (
                <button key={x.id} type="button" className={opt(false)} onClick={() => setWhen(x.id)}>{x.label}</button>
              ))}
            </div>
          </div>
        )}
        {step === 4 && need && svc && t && (
          <div className="rounded-2xl bg-primary p-6 text-on-primary sm:p-8" data-testid="compass-result">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">We would start with</p>
            <h3 className="mt-2 font-display text-3xl">{svc.title}</h3>
            <p className="mt-3 max-w-xl leading-relaxed opacity-85">{need.why}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={when === "explore" ? "/insights" : "/contact"} className="group inline-flex items-center gap-2 rounded-full bg-on-primary px-5 py-2.5 text-sm font-semibold text-primary">
                {t.cta} <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link href={`/services/${svc.slug}`} className="inline-flex items-center rounded-full border border-current px-5 py-2.5 text-sm font-semibold">See the service</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
