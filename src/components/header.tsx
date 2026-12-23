"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/data/site";
import { services } from "@/data/services";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { Menu, Close, Arrow, ServiceIcon, Search } from "./icons";

export function Header() {
  const pathname = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname; // closes by itself when the route changes
  const setOpen = (fn: (v: boolean) => boolean) => setOpenAt(fn(open) ? pathname : null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b transition ${
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-xl" : "border-transparent bg-bg/0"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary">
        Skip to content
      </a>
      <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Reva Gratias, home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.href === "/services" ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition hover:text-brass ${active(item.href) ? "text-brass" : "text-ink"}`}
                >
                  {item.label}
                </Link>
                <div className="invisible absolute left-1/2 top-full w-[26rem] -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="rounded-2xl border border-line bg-surface p-3 shadow-[var(--shadow)]">
                    {services.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-surface-2">
                        <span className="mt-0.5 rounded-lg bg-surface-2 p-2 text-brass"><ServiceIcon name={s.icon} className="h-5 w-5" /></span>
                        <span>
                          <span className="block text-sm font-semibold">{s.title}</span>
                          <span className="mt-0.5 block text-xs leading-snug text-muted">{s.tagline}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active(item.href) ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition hover:text-brass ${active(item.href) ? "text-brass" : "text-ink"}`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <button type="button" onClick={() => window.dispatchEvent(new Event("rg:open-search"))} aria-label="Search the site (Ctrl K)" className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm text-muted transition hover:border-brass-fill hover:text-ink">
            <Search className="h-4 w-4" /><span className="hidden xl:inline">Search</span><kbd className="hidden rounded border border-line px-1.5 text-[0.65rem] xl:inline">Ctrl K</kbd>
          </button>
          <ThemeToggle />
          <Link
            href="/contact"
            className="group hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition hover:opacity-90 sm:inline-flex"
          >
            Book a consultation <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

    </header>
      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto border-t border-line bg-bg px-5 pb-10 pt-6 lg:hidden">
          <nav aria-label="Mobile" className="grid gap-1">
            {nav.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={`block rounded-xl px-3 py-3 font-display text-2xl ${active(item.href) ? "text-brass" : ""}`}
                >
                  {item.label}
                </Link>
                {item.href === "/services" && (
                  <div className="mb-2 ml-3 grid gap-1 border-l border-line pl-4">
                    {services.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} className="py-1.5 text-sm text-muted hover:text-brass">
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <Link href="/contact" className="mt-6 flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-on-primary">
            Book a consultation <Arrow className="h-4 w-4" />
          </Link>
        </div>
      )}
    </>
  );
}
