"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { services } from "@/data/services";
import { posts } from "@/data/posts";
import { Arrow, Search } from "./icons";

type Item = { id: string; group: "Pages" | "Services" | "Insights"; title: string; hint: string; href: string; keywords?: string };

const items: Item[] = [
  { id: "home", group: "Pages", title: "Home", hint: "Back to the start", href: "/" },
  { id: "about", group: "Pages", title: "About us", hint: "Story, values and partners", href: "/about", keywords: "team leadership offices" },
  { id: "services", group: "Pages", title: "All services", hint: "Five disciplines", href: "/services" },
  { id: "work", group: "Pages", title: "Work", hint: "Selected engagements", href: "/work", keywords: "case studies results" },
  { id: "insights", group: "Pages", title: "Insights", hint: "Articles and notes", href: "/insights", keywords: "blog articles" },
  { id: "contact", group: "Pages", title: "Contact", hint: "Book a consultation", href: "/contact", keywords: "email phone enquiry" },
  { id: "calc", group: "Pages", title: "Yield & IRR calculator", hint: "Model a property", href: "/tools/roi-calculator", keywords: "roi tool returns" },
  ...services.map((s) => ({ id: s.slug, group: "Services" as const, title: s.title, hint: s.tagline, href: `/services/${s.slug}`, keywords: s.does.join(" ") })),
  ...posts.map((p) => ({ id: p.slug, group: "Insights" as const, title: p.title, hint: `${p.category} · ${p.mins} min read`, href: `/insights/${p.slug}`, keywords: p.excerpt })),
];

export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return items.filter((i) => i.group !== "Insights" || i.id === posts[0].slug);
    return items.filter((i) => {
      const hay = `${i.title} ${i.hint} ${i.keywords ?? ""} ${i.group}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [q]);

  const show = (v: boolean) => {
    if (v) opener.current = document.activeElement as HTMLElement | null;
    setOpen(v);
    if (!v) opener.current?.focus?.();
  };
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) { setLastPath(pathname); setOpen(false); }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); show(!open); }
      else if (e.key === "/" && !open && !/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) { e.preventDefault(); show(true); }
    };
    const onOpen = () => show(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("rg:open-search", onOpen);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("rg:open-search", onOpen); };
  });

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => input.current?.focus(), 20);
    return () => { clearTimeout(t); document.body.style.overflow = ""; };
  }, [open]);

  const go = (it: Item) => { setOpen(false); setQ(""); router.push(it.href); };

  if (!open) return null;
  const safeSel = Math.min(sel, Math.max(results.length - 1, 0));

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={(e) => { if (e.target === e.currentTarget) show(false); }}>
      <div role="dialog" aria-modal="true" aria-label="Search the site" className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow)]">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="h-5 w-5 shrink-0 text-muted" />
          <input
            ref={input}
            value={q}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={(e) => {
              if (e.key === "Escape") { e.preventDefault(); show(false); }
              else if (e.key === "ArrowDown") { e.preventDefault(); setSel((safeSel + 1) % Math.max(results.length, 1)); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setSel((safeSel - 1 + results.length) % Math.max(results.length, 1)); }
              else if (e.key === "Enter" && results[safeSel]) { e.preventDefault(); go(results[safeSel]); }
              else if (e.key === "Tab") e.preventDefault();
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={results[safeSel] ? `cmdk-${results[safeSel].id}` : undefined}
            aria-label="Search pages, services and articles"
            placeholder="Search pages, services, articles"
            className="h-14 w-full bg-transparent text-base placeholder:text-muted/70 focus:outline-none"
          />
          <kbd className="hidden rounded-md border border-line px-2 py-1 text-[0.7rem] text-muted sm:block">Esc</kbd>
        </div>
        <ul id="cmdk-list" role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <li role="presentation" className="px-4 py-10 text-center text-sm text-muted">No matches for “{q}”.</li>}
          {results.map((it, k) => {
            const head = k === 0 || results[k - 1].group !== it.group ? it.group : null;
            return (
              <li key={it.id} role="presentation">
                {head && <p className="px-3 pb-1 pt-3 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brass">{head}</p>}
                <div
                  id={`cmdk-${it.id}`}
                  role="option"
                  aria-selected={k === safeSel}
                  onMouseMove={() => setSel(k)}
                  onClick={() => go(it)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 ${k === safeSel ? "bg-surface-2" : ""}`}
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{it.title}</span>
                    <span className="block truncate text-xs text-muted">{it.hint}</span>
                  </span>
                  <Arrow className={`h-4 w-4 shrink-0 text-brass transition ${k === safeSel ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"}`} />
                </div>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 text-[0.7rem] text-muted">
          <span><kbd className="rounded border border-line px-1.5">↑</kbd> <kbd className="rounded border border-line px-1.5">↓</kbd> move</span>
          <span><kbd className="rounded border border-line px-1.5">↵</kbd> open</span>
          <span className="ml-auto">Press <kbd className="rounded border border-line px-1.5">Ctrl</kbd> + <kbd className="rounded border border-line px-1.5">K</kbd> anywhere</span>
        </div>
      </div>
    </div>
  );
}
