import type { Metadata } from "next";
import { Container, PageHero, CtaBand, Heading } from "@/components/ui";
import { ServiceCard } from "@/components/cards";
import { Reveal } from "@/components/reveal";
import { services } from "@/data/services";
import { process } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Management consulting, real estate advisory, growth consulting, training and coaching, and investment consulting from one boutique team.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title={<>Five disciplines for the <span className="text-brass">whole estate</span>.</>} lead="Engage one team, or combine several. Every mandate has a named partner, a fixed scope and a plan you can hold us to." />
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (<Reveal key={s.slug} delay={i * 70}><ServiceCard s={s} index={i} /></Reveal>))}
          </div>
        </Container>
      </section>
      <section className="border-y border-line bg-surface-2/50 py-16 sm:py-24">
        <Container>
          <Heading eyebrow="Our approach" title="Every mandate follows the same four steps." center />
          <ol className="mt-12 grid gap-5 md:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="rounded-2xl border border-line bg-surface p-6">
                <span className="font-display text-4xl text-brass">{p.step}</span>
                <h3 className="mt-3 font-display text-xl">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
