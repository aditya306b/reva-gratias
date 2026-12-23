"use client";

import { useMemo, useState } from "react";
import { compute, defaults, fmtCr, type Inputs } from "@/lib/roi";

type Field = { key: keyof Inputs; label: string; min: number; max: number; step: number; unit: string; hint?: string };

const fields: Field[] = [
  { key: "price", label: "Purchase price", min: 2, max: 200, step: 0.5, unit: "₹ Cr" },
  { key: "rent", label: "Monthly rent", min: 1, max: 150, step: 0.5, unit: "₹ lakh" },
  { key: "escalation", label: "Annual rent escalation", min: 0, max: 12, step: 0.5, unit: "%" },
  { key: "vacancy", label: "Vacancy allowance", min: 0, max: 40, step: 1, unit: "%" },
  { key: "opex", label: "Operating costs (share of rent)", min: 0, max: 40, step: 1, unit: "%" },
  { key: "ltv", label: "Loan to value", min: 0, max: 75, step: 5, unit: "%" },
  { key: "rate", label: "Interest rate", min: 5, max: 15, step: 0.25, unit: "%" },
  { key: "loanYears", label: "Loan tenure", min: 5, max: 25, step: 1, unit: "yrs" },
  { key: "hold", label: "Holding period", min: 3, max: 15, step: 1, unit: "yrs" },
  { key: "growth", label: "Annual capital growth", min: -2, max: 12, step: 0.5, unit: "%" },
];

const pct = (v: number) => (Number.isFinite(v) ? `${v.toFixed(1)}%` : "n/a");

export function RoiCalculator({ compact = false }: { compact?: boolean }) {
  const [v, setV] = useState<Inputs>(defaults);
  const r = useMemo(() => compute(v), [v]);
  const shown = compact ? fields.filter((f) => ["price", "rent", "ltv", "hold"].includes(f.key)) : fields;

  const max = Math.max(...r.flows.map(Math.abs), 0.0001);

  const kpis = [
    { label: "Gross yield", value: pct(r.grossYield) },
    { label: "Net yield (NOI)", value: pct(r.netYield) },
    { label: "Cash-on-cash", value: pct(r.cashOnCash) },
    { label: "Levered IRR", value: pct(r.irr), strong: true },
    { label: "Debt cover (DSCR)", value: Number.isFinite(r.dscr) ? `${r.dscr.toFixed(2)}x` : "No debt" },
    { label: "Equity multiple", value: `${r.multiple.toFixed(2)}x` },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr]">
      <form className="grid content-start gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Investment assumptions">
        {shown.map((f) => (
          <div key={f.key} className={compact ? "" : ""}>
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor={`roi-${f.key}`} className="text-sm font-medium">{f.label}</label>
              <output htmlFor={`roi-${f.key}`} className="font-display text-lg tabular-nums text-brass">
                {v[f.key]} <span className="text-xs text-muted">{f.unit}</span>
              </output>
            </div>
            <input
              id={`roi-${f.key}`}
              type="range"
              min={f.min}
              max={f.max}
              step={f.step}
              value={v[f.key]}
              onChange={(e) => setV((s) => ({ ...s, [f.key]: Number(e.target.value) }))}
              className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-line accent-[var(--brass-fill)]"
            />
          </div>
        ))}
        {compact && <p className="text-xs text-muted sm:col-span-2">Other assumptions use sensible defaults. Open the full calculator to adjust all ten.</p>}
      </form>

      <div className="rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow)] sm:p-7" aria-live="polite">
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
          {kpis.map((k) => (
            <div key={k.label}>
              <p className="text-xs uppercase tracking-wider text-muted">{k.label}</p>
              <p className={`mt-1 font-display tabular-nums ${k.strong ? "text-3xl text-brass" : "text-2xl"}`}>{k.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 border-t border-line pt-5">
          <p className="text-xs uppercase tracking-wider text-muted">Annual cash flow to equity (₹ Cr)</p>
          <svg viewBox={`0 0 ${r.flows.length * 28} 120`} className="mt-3 h-32 w-full" role="img" aria-label="Bar chart of yearly equity cash flows, with the final year including sale proceeds">
            <line x1="0" x2={r.flows.length * 28} y1="60" y2="60" stroke="var(--line)" />
            {r.flows.map((c, i) => {
              const h = (Math.abs(c) / max) * 52;
              return (
                <rect key={i} x={i * 28 + 5} y={c >= 0 ? 60 - h : 60} width="18" height={Math.max(h, 1)} rx="3" fill={c >= 0 ? "var(--emerald)" : "var(--danger)"} opacity={i === 0 ? 0.9 : 0.85} />
              );
            })}
          </svg>
          <div className="mt-1 flex justify-between text-[0.7rem] text-muted"><span>Year 0 (equity in)</span><span>Year {v.hold} (incl. exit)</span></div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-5 text-sm">
          <div><dt className="text-muted">Equity required</dt><dd className="font-semibold tabular-nums">{fmtCr(r.equity)}</dd></div>
          <div><dt className="text-muted">Estimated exit value</dt><dd className="font-semibold tabular-nums">{fmtCr(r.exitValue)}</dd></div>
        </dl>
        <p className="mt-5 text-xs leading-relaxed text-muted">Illustrative only. Includes 7% acquisition and 1% sale costs; excludes tax. Not investment advice.</p>
      </div>
    </div>
  );
}
