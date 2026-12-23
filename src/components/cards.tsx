import { SpotLink } from "./spot";
import Link from "next/link";
import type { Service } from "@/data/services";
import type { Post } from "@/data/posts";
import { formatDate } from "@/data/posts";
import { Arrow, Clock, ServiceIcon } from "./icons";

export function ServiceCard({ s, index, wide = false }: { s: Service; index?: number; wide?: boolean }) {
  return (
    <SpotLink href={`/services/${s.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7 shadow-[var(--shadow)] transition hover:-translate-y-1 hover:border-brass-fill">
      <div className="flex items-start justify-between">
        <span className="rounded-xl bg-surface-2 p-3 text-brass"><ServiceIcon name={s.icon} className="h-6 w-6" /></span>
        {index !== undefined && <span className="font-display text-sm text-muted">{String(index + 1).padStart(2, "0")}</span>}
      </div>
      <h3 className={`mt-6 font-display font-semibold leading-tight ${wide ? "text-3xl" : "text-2xl"}`}>{s.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{s.short}</p>
      {wide && (
        <ul className="mt-5 grid gap-2 text-sm text-muted sm:grid-cols-1">
          {s.does.slice(0, 3).map((d) => (<li key={d} className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass-fill" aria-hidden />{d}</li>))}
        </ul>
      )}
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brass">
        Explore <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </SpotLink>
  );
}

export function PostCard({ p, large = false }: { p: Post; large?: boolean }) {
  return (
    <Link href={`/insights/${p.slug}`} className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow)] transition hover:-translate-y-1 hover:border-brass-fill ${large ? "lg:flex-row" : ""}`}>
      <div className={`relative flex items-end overflow-hidden bg-primary p-6 text-on-primary ${large ? "min-h-56 lg:w-2/5" : "h-40"}`}>
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-brass-fill/30" aria-hidden />
        <div className="absolute right-10 top-12 h-24 w-24 rounded-full border border-current/30" aria-hidden />
        <span className="relative rounded-full bg-on-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">{p.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className={`font-display leading-tight ${large ? "text-3xl" : "text-xl"}`}>{p.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{p.excerpt}</p>
        <div className="mt-5 flex items-center gap-4 text-xs text-muted">
          <span>{formatDate(p.date)}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {p.mins} min read</span>
        </div>
      </div>
    </Link>
  );
}
