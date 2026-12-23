import { cities, metrics, quarters, series, type Metric } from "@/data/index";

/** A slow ticker of the latest readings. Server-rendered, pure CSS motion, hidden from screen readers (the full chart is in the Estate Index section). */
export function MarketTicker() {
  const last = quarters.length - 1;
  const items: { key: string; label: string; value: string; delta: string; good: boolean }[] = [];
  for (const m of Object.keys(metrics) as Metric[]) {
    for (const c of cities) {
      const s = series[m][c];
      const d = s[last] - s[last - 1];
      const good = metrics[m].goodUp ? d >= 0 : d <= 0;
      items.push({
        key: `${m}-${c}`,
        label: `${c} · ${metrics[m].label}`,
        value: `${s[last].toFixed(metrics[m].decimals)}${metrics[m].unit}`,
        delta: `${d >= 0 ? "▲" : "▼"} ${Math.abs(d).toFixed(metrics[m].decimals)}`,
        good,
      });
    }
  }
  return (
    <div aria-hidden className="dark border-y border-line bg-surface text-ink">
      <div className="flex items-center gap-4 overflow-hidden py-3">
        <span className="ml-5 hidden shrink-0 rounded-full bg-lime px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#07150f] sm:ml-8 sm:block">Sample index · {quarters[last]}</span>
        <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <ul className="marquee ticker flex w-max gap-10 text-sm">
            {[...items, ...items].map((it, i) => (
              <li key={i} className="flex items-baseline gap-2 whitespace-nowrap">
                <span className="text-muted">{it.label}</span>
                <span className="font-semibold tabular-nums">{it.value}</span>
                <span className={`text-xs tabular-nums ${it.good ? "text-emerald" : "text-danger"}`}>{it.delta}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
