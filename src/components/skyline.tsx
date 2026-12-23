"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { services } from "@/data/services";
import { Arrow, ServiceIcon } from "./icons";

// Five towers, one per service. Hover, focus or tap a tower to learn about the service.
const towers = [
  { x: 22, w: 78, h: 205 },
  { x: 116, w: 80, h: 285 },
  { x: 212, w: 88, h: 345 },
  { x: 316, w: 80, h: 255 },
  { x: 412, w: 82, h: 310 },
];
const GROUND = 392;

function Windows({ x, y, w, h, seed }: { x: number; y: number; w: number; h: number; seed: number }) {
  const cols = Math.floor((w - 14) / 17);
  const rows = Math.floor((h - 34) / 25);
  const out = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const n = Math.sin(seed * 91.7 + r * 12.9898 + c * 78.233) * 43758.5453;
      const lit = n - Math.floor(n) > 0.45;
      out.push(
        <rect
          key={`${r}-${c}`}
          className={`win ${lit ? "lit" : ""}`}
          x={x + 9 + c * 17}
          y={y + 26 + r * 25}
          width="10"
          height="14"
          rx="2"
          style={{ ["--t" as string]: `${((r * 7 + c * 3) % 9) * 0.45}s` }}
        />,
      );
    }
  }
  return <>{out}</>;
}

export function Skyline() {
  const [active, setActive] = useState<number | null>(null);
  const far = useMemo(() => [8, 60, 118, 188, 250, 330, 398, 450].map((x, i) => ({ x, h: 60 + ((i * 53) % 90), w: 38 })), []);
  const s = active === null ? null : services[active];

  return (
    <div className="w-full">
      <svg viewBox="0 0 520 430" className="h-auto w-full overflow-visible" role="group" aria-label="Interactive skyline: five towers, one for each of our services">
        <defs>
          <linearGradient id="tw" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--primary)" stopOpacity="1" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="tw-on" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--brass-fill)" />
            <stop offset="1" stopColor="var(--brass-fill)" stopOpacity="0.7" />
          </linearGradient>
          <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="var(--brass-fill)" stopOpacity="0.5" />
            <stop offset="1" stopColor="var(--brass-fill)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* sun by day, moon by night */}
        <g className="sky-layer" style={{ ["--f" as string]: 5 }}>
          <circle cx="408" cy="82" r="92" fill="url(#halo)" />
          <g className="light-only"><circle cx="408" cy="82" r="30" fill="var(--brass-fill)" /></g>
          <g className="dark-only">
            <circle cx="408" cy="82" r="28" fill="var(--ink)" opacity="0.95" />
            <circle cx="420" cy="74" r="25" fill="var(--bg)" />
            {[[60, 40], [140, 90], [220, 30], [300, 70], [90, 130], [470, 150], [350, 20], [180, 150]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="1.6" fill="var(--ink)" opacity="0.7" className="win lit" style={{ ["--t" as string]: `${i * 0.6}s`, fill: "var(--ink)" }} />
            ))}
          </g>
        </g>

        {/* distant skyline */}
        <g className="sky-layer" style={{ ["--f" as string]: 9 }} opacity="0.22">
          {far.map((b, i) => (<rect key={i} x={b.x} y={GROUND - b.h} width={b.w} height={b.h} rx="2" fill="var(--ink)" />))}
        </g>

        <path d="M10 392H510" stroke="var(--line)" strokeWidth="2" />

        {/* towers */}
        <g className={`towers sky-layer ${active !== null ? "has-active" : ""}`} style={{ ["--f" as string]: 14 }}>
          {towers.map((t, i) => {
            const sv = services[i];
            const y = GROUND - t.h;
            const on = active === i;
            return (
              <Link
                key={sv.slug}
                href={`/services/${sv.slug}`}
                aria-label={`${sv.title}: ${sv.tagline}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={(e) => {
                  // On touch screens the first tap previews, the second opens.
                  if (window.matchMedia("(hover: none)").matches && active !== i) {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
                className="outline-none"
              >
                <g className="tower" style={{ ["--i" as string]: i }}>
                  <g className={`tower-body ${on ? "on" : ""}`}>
                    <rect x={t.x} y={y} width={t.w} height={t.h} rx="4" fill={on ? "url(#tw-on)" : "url(#tw)"} />
                    <rect x={t.x} y={y} width={t.w} height="9" rx="4" fill="var(--ink)" opacity="0.18" />
                    <Windows x={t.x} y={y} w={t.w} h={t.h} seed={i + 1} />
                    <text x={t.x + t.w / 2} y={y - 12} textAnchor="middle" fontSize="13" fontWeight="600" fill={on ? "var(--brass)" : "var(--muted)"} style={{ fontFamily: "var(--font-fraunces), serif" }}>
                      {String(i + 1).padStart(2, "0")}
                    </text>
                  </g>
                  {/* generous hit area */}
                  <rect x={t.x - 6} y={y - 28} width={t.w + 12} height={t.h + 28} fill="transparent" />
                </g>
              </Link>
            );
          })}
        </g>

        {/* growth line */}
        <path className="draw" pathLength={1} style={{ ["--len" as string]: 1 }} d="M18 372 C 110 366, 170 310, 238 252 S 380 140, 504 40" fill="none" stroke="var(--brass-fill)" strokeWidth="4" strokeLinecap="round" opacity="0.95" pointerEvents="none" />
        <circle cx="504" cy="40" r="7" fill="var(--brass-fill)" pointerEvents="none" />
        <circle cx="504" cy="40" r="15" fill="none" stroke="var(--brass-fill)" strokeOpacity="0.4" pointerEvents="none" />
      </svg>

      <div className="mt-4 min-h-[8.5rem] rounded-2xl border border-line bg-surface/80 p-5 shadow-[var(--shadow)] backdrop-blur" aria-live="polite" data-testid="skyline-card">
        {s ? (
          <div className="flex items-start gap-4">
            <span className="rounded-xl bg-surface-2 p-3 text-brass"><ServiceIcon name={s.icon} className="h-6 w-6" /></span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">Tower {String((active ?? 0) + 1).padStart(2, "0")}</p>
              <h3 className="font-display text-xl leading-tight">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.short}</p>
              <Link href={`/services/${s.slug}`} className="group mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brass">
                Explore this service <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex h-full min-h-[6.5rem] flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">Five towers, five disciplines</p>
            <p className="mt-1 font-display text-xl leading-tight">Hover, focus or tap a tower.</p>
            <p className="mt-1 text-sm text-muted">Each one opens a service. Together they cover the whole estate.</p>
          </div>
        )}
      </div>
    </div>
  );
}
