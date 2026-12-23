import type { Metadata } from "next";
import { Container, Heading, PageHero, CtaBand, Button } from "@/components/ui";
import { Reveal, Counter } from "@/components/reveal";
import { values, timeline, site, stats } from "@/data/site";
import { team } from "@/data/team";
import { Pin } from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description: "Reva Gratias is a boutique corporate and commercial estate advisory founded in 2014. Meet the partners and the principles behind the firm.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>A boutique, built around <span className="text-brass">candour and craft</span>.</>}
        lead="We started Reva Gratias in 2014 to give companies and investors the kind of senior, joined-up advice that large firms promise and rarely deliver."
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <Heading eyebrow="Our story" title="Why a boutique, and why now." />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              <p>Our founders met on opposite sides of a property negotiation. One represented the occupier, the other the landlord. Both agreed on one thing afterwards: the best outcomes came when someone in the room understood the business, the building and the balance sheet at the same time.</p>
              <p>Reva Gratias was built on that idea. We combine management consulting, real estate advisory, growth strategy, training and investment counsel because clients rarely face these problems one at a time.</p>
              <p>The name joins <em>Reva</em>, a Sanskrit word for the swift, flowing river, with <em>Gratias</em>, Latin for thanks. Movement and gratitude: advice that keeps things flowing, and relationships that last.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5 self-start">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
                <p className="font-display text-4xl text-brass"><Counter to={s.value} prefix={s.prefix} suffix={s.suffix} /></p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface-2/50 py-16 sm:py-24">
        <Container>
          <Heading eyebrow="What we stand for" title="Four values we hold ourselves to." center />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-line bg-surface p-7">
                  <h3 className="font-display text-2xl text-brass">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Heading eyebrow="Leadership" title="The partners you will actually work with." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 80}>
                <article className="h-full overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow)]">
                  <div className="relative flex h-44 items-center justify-center" style={{ background: `linear-gradient(135deg, hsl(${m.hue} 45% 32%), hsl(${m.hue + 25} 40% 18%))` }} aria-hidden>
                    <span className="font-display text-5xl text-white/90">{m.name.split(" ").map((n) => n[0]).join("")}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl">{m.name}</h3>
                    <p className="mt-1 text-sm font-medium text-brass">{m.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{m.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted">Sample profiles for demonstration. Replace with real team details and photographs.</p>
        </Container>
      </section>

      <section className="border-y border-line bg-surface-2/50 py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Heading eyebrow="Our journey" title="Eleven years, one idea." lead="From two partners in a rented office to a three-city practice, we have grown by saying no to most of the work we were offered." />
          <ol className="relative space-y-8 border-l border-line pl-8">
            {timeline.map((t, i) => (
              <li key={t.year} className="relative">
                <Reveal delay={i * 60}>
                  <span className="absolute -left-[2.45rem] top-1.5 h-3 w-3 rounded-full border-2 border-brass-fill bg-bg" aria-hidden />
                  <p className="font-display text-2xl text-brass">{t.year}</p>
                  <p className="mt-1 leading-relaxed text-muted">{t.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Heading eyebrow="Where to find us" title="Three cities, one standard." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {site.offices.map((o) => (
              <div key={o.city} className="rounded-2xl border border-line bg-surface p-7 shadow-[var(--shadow)]">
                <Pin className="h-6 w-6 text-brass" />
                <h3 className="mt-4 font-display text-2xl">{o.city}</h3>
                <p className="text-sm font-medium text-brass">{o.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{o.address}</p>
              </div>
            ))}
          </div>
          <div className="mt-10"><Button href="/contact" arrow>Get in touch</Button></div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
