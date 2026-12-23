import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { Mail, Phone, Pin, Clock } from "@/components/icons";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free 45-minute consultation with a Reva Gratias partner. Offices in Mumbai, Bengaluru and Dubai.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Tell us what you are <span className="text-brass">working on</span>.</>} lead="Share a few details and a partner will reply within one working day. The first call is free." />
      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />
          <aside className="grid content-start gap-5">
            <div className="rounded-2xl border border-line bg-surface p-7 shadow-[var(--shadow)]">
              <h2 className="font-display text-2xl">Direct lines</h2>
              <ul className="mt-5 grid gap-4 text-sm">
                <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-brass" /><a className="hover:text-brass" href={`mailto:${site.email}`}>{site.email}</a></li>
                <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-brass" /><a className="hover:text-brass" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
                <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-brass" /><span>{site.hours}</span></li>
              </ul>
            </div>
            {site.offices.map((o) => (
              <div key={o.city} className="rounded-2xl border border-line bg-surface p-6">
                <div className="flex items-center gap-3"><Pin className="h-5 w-5 text-brass" /><h3 className="font-display text-xl">{o.city}</h3><span className="text-xs text-muted">{o.role}</span></div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{o.address}</p>
              </div>
            ))}
          </aside>
        </Container>
      </section>
    </>
  );
}
