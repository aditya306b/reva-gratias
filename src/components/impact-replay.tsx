"use client";

import { useState } from "react";

type Row = { label: string; unit: string; before: number; after: number; lowerIsBetter?: boolean };
const stories: { id: string; tab: string; title: string; summary: string; rows: Row[] }[] = [
  {
    id: "estate",
    tab: "Estate consolidation",
    title: "A 4,200-seat estate, rebuilt around how people actually work",
    summary: "We mapped every lease and desk, then consolidated eleven floors into six and renegotiated the rest.",
    rows: [
      { label: "Occupancy", unit: "%", before: 48, after: 78 },
      { label: "Annual occupancy cost", unit: " cr", before: 142, after: 101, lowerIsBetter: true },
      { label: "Lease events with a plan", unit: "%", before: 22, after: 100 },
    ],
  },
  {
    id: "vacancy",
    tab: "Landlord repositioning",
    title: "A half-empty business park, repositioned in four quarters",
    summary: "New tenant mix, a pricing ladder and one anchor tenant moved a stalled asset into a waiting list.",
    rows: [
      { label: "Vacancy", unit: "%", before: 31, after: 9, lowerIsBetter: true },
      { label: "Average rent", unit: " /sqft", before: 62, after: 79 },
      { label: "Average lease term", unit: " yrs", before: 2.4, after: 4.8 },
    ],
  },
  {
    id: "growth",
    tab: "Market entry",
    title: "A manufacturer's first Gulf market, entered without the usual detours",
    summary: "Segment choice, partner shortlist and a staged commitment plan, tested against the numbers first.",
    rows: [
      { label: "Time to first order", unit: " mo", before: 14, after: 5, lowerIsBetter: true },
      { label: "Sales cost per order", unit: " k", before: 96, after: 58, lowerIsBetter: true },
      { label: "Pipeline value", unit: " cr", before: 4, after: 27 },
    ],
  },
];

const fmt = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1));

/** A scrubber that replays an engagement from day zero to month eighteen. Sample outcomes for illustration. */
export function ImpactReplay() {
  const [id, setId] = useState(stories[0].id);
  const [t, setT] = useState(100);
  const s = stories.find((x) => x.id === id)!;
  const month = Math.round((t / 100) * 18);
  const bar = "h-3 rounded-full transition-[width] duration-150";

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.4fr]" data-testid="impact">
      <div>
        <div role="tablist" aria-label="Engagements" className="flex flex-wrap gap-2 lg:flex-col">
          {stories.map((x) => (
            <button key={x.id} role="tab" type="button" aria-selected={id === x.id} onClick={() => setId(x.id)}
              className={`rounded-full border px-4 py-2.5 text-left text-sm font-semibold transition lg:rounded-2xl lg:px-5 lg:py-4 ${id === x.id ? "border-primary bg-primary text-on-primary" : "border-line bg-surface hover:border-brass-fill"}`}>
              {x.tab}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow)] sm:p-8">
        <h3 className="font-display text-2xl leading-snug sm:text-3xl">{s.title}</h3>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">{s.summary}</p>
        <div className="mt-8 space-y-6">
          {s.rows.map((r) => {
            const now = r.before + (r.after - r.before) * (t / 100);
            const max = Math.max(r.before, r.after) * 1.05;
            const improved = r.lowerIsBetter ? now < r.before : now > r.before;
            return (
              <div key={r.label}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-medium">{r.label}</span>
                  <span className="font-display text-2xl tabular-nums" data-testid="impact-value">{fmt(now)}{r.unit}</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-surface-2" aria-hidden>
                  <div className={`${bar} ${improved ? "bg-lime" : "bg-muted/50"}`} style={{ width: `${(now / max) * 100}%` }} />
                </div>
                <p className="mt-1 text-xs text-muted">Start {fmt(r.before)}{r.unit} · Month 18 {fmt(r.after)}{r.unit}</p>
              </div>
            );
          })}
        </div>
        <label htmlFor="impact-scrub" className="mt-8 flex items-center justify-between text-sm font-semibold">
          <span>Replay the engagement</span>
          <span className="text-brass" data-testid="impact-month">{month === 0 ? "Day zero" : `Month ${month}`}</span>
        </label>
        <input id="impact-scrub" type="range" min={0} max={100} step={1} value={t} onChange={(e) => setT(Number(e.target.value))}
          aria-valuetext={month === 0 ? "Day zero" : `Month ${month}`}
          className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-line accent-[var(--brass-fill)]" />
        <p className="mt-3 text-xs text-muted">Illustrative engagements with sample numbers.</p>
      </div>
    </div>
  );
}
