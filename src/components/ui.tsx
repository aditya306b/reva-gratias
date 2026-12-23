import Link from "next/link";
import type { ReactNode, ComponentProps } from "react";
import { Arrow } from "./icons";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-brass ${className}`}>
      <span className="h-px w-8 bg-brass-fill" aria-hidden />
      {children}
    </p>
  );
}

export function Heading({ eyebrow, title, lead, center = false }: { eyebrow?: string; title: ReactNode; lead?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <Eyebrow className={center ? "justify-center" : ""}>{eyebrow}</Eyebrow>}
      <h2 className="font-display text-3xl leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

type BtnProps = ComponentProps<typeof Link> & { variant?: "primary" | "secondary" | "ghost"; arrow?: boolean };
export function Button({ variant = "primary", arrow = false, className = "", children, ...rest }: BtnProps) {
  const styles = {
    primary: "bg-primary text-on-primary hover:opacity-90",
    secondary: "border border-line bg-surface text-ink hover:border-brass-fill",
    ghost: "text-ink hover:text-brass",
  }[variant];
  return (
    <Link
      {...rest}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${styles} ${className}`}
    >
      {children}
      {arrow && <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />}
    </Link>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow)] sm:p-8 ${className}`}>{children}</div>;
}

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_85%_-10%,color-mix(in_srgb,var(--brass-fill)_18%,transparent),transparent)]" />
      <Container className="py-20 sm:py-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p>}
        {children}
      </Container>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grain relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-on-primary sm:px-14 sm:py-20">
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-display text-3xl leading-tight sm:text-5xl">Let&apos;s talk about what you are trying to build.</h2>
              <p className="mt-4 max-w-xl text-base opacity-80 sm:text-lg">A 45-minute call with a partner. No deck, no obligation, and an honest view on whether we are the right fit.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="/contact" className="group inline-flex items-center gap-2 rounded-full bg-on-primary px-7 py-3.5 text-sm font-semibold text-primary transition hover:opacity-90">
                Book a consultation <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link href="/work" className="inline-flex items-center rounded-full border border-current/40 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10">
                See our work
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
