"use client";

import { useState } from "react";
import { cities, metrics, quarters, series, type City, type Metric } from "@/data/index";

const W = 640, H = 260, PX = 28, PT = 24, PB = 34;

export function EstateIndex() {
  const [city, setCity] = useState<City>("Mumbai");
  const [metric, setMetric] = useState<Metric>("rent");
  const [i, setI] = useState(quarters.length - 1);

  const m = metrics[metric];
  const data = series[metric][city];
  const lo = Math.min(...data), hi = Math.max(...data);
  const pad = (hi - lo || 1) * 0.35;
  const x = (k: number) => PX + (k / (data.length - 1)) * (W - PX * 2);
  const y = (v: number) => PT + (1 - (v - (lo - pad)) / (hi + pad - (lo - pad))) * (H - PT - PB);
  const line = data.map((v, k) => `${k ? "L" : "M"}${x(k).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(data.length - 1)} ${H - PB} L${x(0)} ${H - PB} Z`;
  const now = data[i];
  const delta = now - data[0];
  const good = m.goodUp ? delta >= 0 : delta <= 0;
  const fmt = (v: number) => `${v.toFixed(m.decimals)}${m.unit}`;
  const sign = delta >= 0 ? "+" : "−";

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    setI(Math.max(0, Math.min(data.length - 1, Math.round(((px - PX) / (W - PX * 2)) * (data.length - 1)))));
  };

  const pill = (active: boolean) => `rounded-full border px-4 py-2 text-sm font-medium transition ${active ? "border-primary bg-primary text-on-primary" : "border-line bg-surface hover:border-brass-fill"}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
      <div>
        <div role="group" aria-label="Choose a city" className="flex flex-wrap gap-2">
          {cities.map((c) => (<button key={c} type="button" aria-pressed={city === c} onClick={() => setCity(c)} className={pill(city === c)}>{c}</button>))}
        </div>
        <div role="group" aria-label="Choose a measure" className="mt-3 flex flex-wrap gap-2">
          {(Object.keys(metrics) as Metric[]).map((k) => (<button key={k} type="button" aria-pressed={metric === k} onClick={() => setMetric(k)} className={pill(metric === k)}>{metrics[k].label}</button>))}
        </div>
        <div className="mt-8" aria-live="polite">
          <p className="text-xs uppercase tracking-wider text-muted">{city} · {quarters[i]}</p>
          <p className="mt-1 font-display text-6xl tabular-nums tracking-tight" data-testid="index-value">{fmt(now)}</p>
          <p className={`mt-2 text-sm font-semibold ${good ? "text-emerald" : "text-danger"}`}>
            {sign}{Math.abs(delta).toFixed(m.decimals)}{m.unit} since {quarters[0]}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{m.note}.</p>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-4 shadow-[var(--shadow)] sm:p-6">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full touch-pan-y select-none" onPointerMove={onMove} onPointerDown={onMove} role="img" aria-label={`${m.label} for ${city} across eight quarters, from ${fmt(data[0])} to ${fmt(data[data.length - 1])}`}>
          <defs>
            <linearGradient id="ei-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--brass-fill)" stopOpacity="0.35" />
              <stop offset="1" stopColor="var(--brass-fill)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((g) => (<line key={g} x1={PX} x2={W - PX} y1={PT + (g / 3) * (H - PT - PB)} y2={PT + (g / 3) * (H - PT - PB)} stroke="var(--line)" strokeDasharray="3 5" />))}
          <g key={`${city}-${metric}`}>
            <path d={area} fill="url(#ei-fill)" style={{ animation: "rise 0.8s ease both" }} />
            <path className="draw" pathLength={1} style={{ ["--len" as string]: 1 }} d={line} fill="none" stroke="var(--brass-fill)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <line x1={x(i)} x2={x(i)} y1={PT - 8} y2={H - PB} stroke="var(--brass)" strokeWidth="1.5" strokeDasharray="4 4" />
          {data.map((v, k) => (<circle key={k} cx={x(k)} cy={y(v)} r={k === i ? 7 : 3.5} fill={k === i ? "var(--brass-fill)" : "var(--surface)"} stroke="var(--brass-fill)" strokeWidth="2.5" style={{ transition: "r .2s" }} />))}
          {quarters.map((q, k) => (<text key={q} x={x(k)} y={H - 10} textAnchor="middle" fontSize="12" fill={k === i ? "var(--ink)" : "var(--muted)"} fontWeight={k === i ? 700 : 400}>{q}</text>))}
        </svg>
        <label htmlFor="index-scrub" className="sr-only">Quarter</label>
        <input id="index-scrub" type="range" min={0} max={quarters.length - 1} step={1} value={i} onChange={(e) => setI(Number(e.target.value))} aria-valuetext={`${quarters[i]}: ${fmt(now)}`} className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-line accent-[var(--brass-fill)]" />
        <p className="mt-3 text-xs text-muted">Sample data for demonstration. Drag across the chart or use the slider to move through the quarters.</p>
      </div>
    </div>
  );
}
