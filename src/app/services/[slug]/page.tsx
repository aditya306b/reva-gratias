import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Heading, CtaBand, Eyebrow, Button } from "@/components/ui";
import { Faq } from "@/components/faq";
import { Check, ServiceIcon, Arrow } from "@/components/icons";
import { services, getService } from "@/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.title, description: `${s.tagline} ${s.short}`, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_85%_-10%,color-mix(in_srgb,var(--brass-fill)_18%,transparent),transparent)]" />
        <Container className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
              <Link href="/services" className="hover:text-brass">Services</Link> <span aria-hidden>/</span> <span className="text-ink">{s.title}</span>
            </nav>
            <Eyebrow>{s.title}</Eyebrow>
            <h1 className="font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl">{s.tagline}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{s.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" arrow>Discuss this service</Button>
              <Button href="/work" variant="secondary">See related work</Button>
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-surface p-8 shadow-[var(--shadow)]">
            <span className="inline-flex rounded-xl bg-surface-2 p-3 text-brass"><ServiceIcon name={s.icon} className="h-7 w-7" /></span>
            <p className="mt-6 font-display text-5xl text-brass">{s.metric.value}</p>
            <p className="mt-2 text-muted">{s.metric.label}</p>
            <p className="mt-6 text-xs text-muted">Typical outcome across recent engagements (sample figure).</p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <Heading eyebrow="What we do" title="Where we can help." />
            <ul className="mt-8 grid gap-3">
              {s.does.map((d) => (<li key={d} className="flex gap-3 rounded-xl border border-line bg-surface p-4"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald" /><span>{d}</span></li>))}
            </ul>
          </div>
          <div>
            <Heading eyebrow="What you receive" title="Tangible deliverables." />
            <ul className="mt-8 grid gap-3">
              {s.deliverables.map((d, i) => (<li key={d} className="flex gap-4 rounded-xl border border-line bg-surface p-4"><span className="font-display text-xl text-brass">0{i + 1}</span><span>{d}</span></li>))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface-2/50 py-16 sm:py-24">
        <Container>
          <Heading eyebrow="How it works" title="A simple engagement model." center />
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {s.model.map((m, i) => (
              <li key={m.title} className="rounded-2xl border border-line bg-surface p-7">
                <span className="font-display text-4xl text-brass">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl">{m.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{m.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            <p className="md:col-span-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-brass">Best suited to</p>
            {s.forWho.map((w) => (<div key={w} className="rounded-xl border border-line bg-surface px-5 py-4 text-center text-sm">{w}</div>))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Heading eyebrow="FAQ" title={`About ${s.title.toLowerCase()}`} />
          <Faq items={s.faqs} />
        </Container>
      </section>

      <section className="border-t border-line py-14">
        <Container>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-brass">Other services</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="group flex items-center justify-between rounded-xl border border-line bg-surface px-5 py-4 text-sm font-semibold transition hover:border-brass-fill">
                {o.title} <Arrow className="h-4 w-4 text-brass transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
