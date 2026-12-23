import Link from "next/link";
import { site, nav } from "@/data/site";
import { services } from "@/data/services";
import { Logo } from "./logo";
import { Container } from "./ui";
import { NewsletterForm } from "./newsletter-form";
import { Mail, Phone, Pin } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-2/60">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{site.description}</p>
            <ul className="mt-6 grid gap-3 text-sm text-muted">
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-brass" /><a className="hover:text-brass" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-brass" /><a className="hover:text-brass" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
              <li className="flex items-start gap-3"><Pin className="mt-0.5 h-4 w-4 shrink-0 text-brass" /><span>{site.offices[0].address}</span></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">Services</h3>
            <ul className="mt-5 grid gap-3 text-sm">
              {services.map((s) => (<li key={s.slug}><Link className="text-muted transition hover:text-ink" href={`/services/${s.slug}`}>{s.title}</Link></li>))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">Company</h3>
            <ul className="mt-5 grid gap-3 text-sm">
              {nav.map((n) => (<li key={n.href}><Link className="text-muted transition hover:text-ink" href={n.href}>{n.label}</Link></li>))}
              <li><Link className="text-muted transition hover:text-ink" href="/tools/roi-calculator">Yield calculator</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">The Reva Letter</h3>
            <p className="mt-5 text-sm leading-relaxed text-muted">One considered email a month on estate, capital and leadership. No noise.</p>
            <NewsletterForm />
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Reva Gratias Advisory Pvt. Ltd. All rights reserved. Sample content for demonstration.</p>
          <div className="flex gap-6">
            <Link className="hover:text-ink" href="/privacy">Privacy</Link>
            <Link className="hover:text-ink" href="/terms">Terms</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
