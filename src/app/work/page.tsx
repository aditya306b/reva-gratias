import type { Metadata } from "next";
import { Container, PageHero, CtaBand, Heading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { cases } from "@/data/cases";
import { testimonials } from "@/data/testimonials";
import { Testimonials } from "@/components/testimonials";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected Reva Gratias engagements across real estate advisory, management consulting, growth, training and investment.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  void testimonials;
  return (
    <>
      <PageHero eyebrow="Selected work" title={<>Results we are <span className="text-brass">proud to put numbers on</span>.</>} lead="A selection of recent engagements. Client names are withheld under confidentiality; figures are representative samples for this demonstration." />
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {cases.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 2) * 90}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 shadow-[var(--shadow)] sm:p-9">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold text-brass">{c.service}</span>
                    <span className="text-xs text-muted">{c.client}</span>
                  </div>
                  <h2 className="mt-5 font-display text-2xl leading-tight sm:text-3xl">{c.title}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{c.summary}</p>
                  <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-line pt-6">
                    {c.results.map((r) => (
                      <div key={r.l}><dd className="font-display text-2xl text-brass sm:text-3xl">{r.v}</dd><dt className="mt-1 text-xs leading-snug text-muted">{r.l}</dt></div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-t border-line bg-surface-2/50 py-16 sm:py-24">
        <Container>
          <Heading eyebrow="Client voices" title="What it was like to work with us." />
          <div className="mt-12"><Testimonials /></div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
