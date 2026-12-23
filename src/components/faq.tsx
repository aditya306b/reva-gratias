import { Plus } from "./icons";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface shadow-[var(--shadow)]">
      {items.map((f) => (
        <details key={f.q} className="group px-5 py-1 sm:px-7">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-lg sm:text-xl [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus className="h-5 w-5 shrink-0 text-brass transition group-open:rotate-45" />
          </summary>
          <p className="pb-6 pr-8 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
