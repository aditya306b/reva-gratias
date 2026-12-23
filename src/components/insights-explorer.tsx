"use client";

import { useMemo, useState } from "react";
import type { Post } from "@/data/posts";
import { categories } from "@/data/posts";
import { PostCard } from "./cards";
import { Search } from "./icons";

export function InsightsExplorer({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [q, setQ] = useState("");

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter(
      (p) => (cat === "All" || p.category === cat) && (!needle || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(needle)),
    );
  }, [posts, cat, q]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${cat === c ? "border-primary bg-primary text-on-primary" : "border-line bg-surface hover:border-brass-fill"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-80">
          <label htmlFor="insight-search" className="sr-only">Search insights</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            id="insight-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search insights"
            className="w-full rounded-full border border-line bg-surface py-2.5 pl-11 pr-4 text-sm placeholder:text-muted/70 focus:border-brass-fill focus:outline-none"
          />
        </div>
      </div>

      <p className="mt-6 text-sm text-muted" role="status" aria-live="polite">
        {shown.length} {shown.length === 1 ? "article" : "articles"}
        {cat !== "All" ? ` in ${cat}` : ""}
        {q ? ` matching “${q}”` : ""}
      </p>

      {shown.length ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (<PostCard key={p.slug} p={p} />))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-surface p-12 text-center">
          <p className="font-display text-2xl">Nothing matches that search.</p>
          <p className="mt-2 text-muted">Try a different keyword or clear the filter.</p>
          <button type="button" onClick={() => { setCat("All"); setQ(""); }} className="mt-5 rounded-full border border-line px-5 py-2 text-sm font-semibold transition hover:border-brass-fill">Reset filters</button>
        </div>
      )}
    </div>
  );
}
