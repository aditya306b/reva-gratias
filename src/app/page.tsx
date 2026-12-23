import { Container, Heading, Button, CtaBand, Eyebrow } from "@/components/ui";
import { Reveal, Counter } from "@/components/reveal";
import { Skyline } from "@/components/skyline";
import { HeroStage } from "@/components/hero-stage";
import { MarketTicker } from "@/components/market-ticker";
import { Compass } from "@/components/compass";
import { ImpactReplay } from "@/components/impact-replay";
import { Spot } from "@/components/spot";
import { EstateIndex } from "@/components/estate-index";
import { ServiceCard, PostCard } from "@/components/cards";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { RoiCalculator } from "@/components/roi-calculator";
import { Check } from "@/components/icons";
import { services } from "@/data/services";
import { posts } from "@/data/posts";
import { cases } from "@/data/cases";
import { site, stats, clients, pillars, process, faqs } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  foundingDate: String(site.founded),
  areaServed: ["IN", "AE"],
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
  makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
};

export default function Home() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: always a dark stage, so the lime signal reads in both themes */}
      <HeroStage className="dark relative overflow-hidden bg-bg text-ink">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_30rem_at_var(--mx,78%)_var(--my,12%),color-mix(in_srgb,var(--lime)_20%,transparent),transparent),radial-gradient(44rem_30rem_at_0%_100%,color-mix(in_srgb,var(--emerald)_16%,transparent),transparent)]" />
        <div className="hero-grid pointer-events-none absolute inset-0 -z-10" />
        <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.12fr_1fr] lg:py-32">
          <div>
            <Eyebrow>Corporate &amp; commercial estate boutique</Eyebrow>
            <h1 className="font-display text-[2.75rem] font-semibold leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.2rem]" aria-label="Advice for the estate, the capital and the people behind it.">
              {["Advice", "for", "the", "estate,", "the", "capital", "and", "the", "people", "behind", "it."].map((w, k) => (
                <span key={k} aria-hidden className={`word ${w === "estate," ? "text-brass" : ""}`} style={{ ["--i" as string]: k }}>{w}</span>
              ))}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Reva Gratias brings management consulting, real estate advisory, growth strategy, leadership coaching and investment counsel to one accountable team.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/contact" arrow>Book a consultation</Button>
              <Button href="#start" variant="secondary">Find your starting point</Button>
            </div>
            <ul className="mt-10 flex max-w-xl flex-wrap gap-2.5 text-sm">
              {["Partner-led on every mandate", "Fixed-fee advisory", "Mumbai · Bengaluru · Dubai", "Models you can open and question"].map((t) => (
                <li key={t} className="flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-muted"><Check className="h-4 w-4 shrink-0 text-emerald" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-lg lg:max-w-none"><Skyline /></div>
        </Container>
      </HeroStage>

      <MarketTicker />

      {/* Trusted by */}
      <section aria-label="Clients" className="py-8">
        <Container>
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.22em] text-muted">Trusted by leadership teams, landlords and investors</p>
        </Container>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="marquee flex w-max gap-14 pr-14 font-display text-xl font-medium text-muted">
            {[...clients, ...clients].map((c, i) => (
              <li key={i} aria-hidden={i >= clients.length} className="whitespace-nowrap">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stats */}
      <section className="pb-16 pt-6 sm:pb-20">
        <Container>
          <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80} className="flex flex-col border-l-2 border-brass-fill pl-6">
                <dt className="order-2 mt-2 text-sm text-muted">{s.label}</dt>
                <dd className="order-1 font-display text-5xl font-semibold tracking-tight sm:text-6xl"><Counter to={s.value} prefix={s.prefix} suffix={s.suffix} /></dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* Services: bento */}
      <section className="py-16 sm:py-24" id="services">
        <Container>
          <Heading eyebrow="What we do" title="Five disciplines, one accountable team." lead="Most problems in corporate estate cross strategy, property and capital. We cover all three, so you do not have to coordinate four advisers." />
          <div className="mt-14 grid gap-5 lg:grid-cols-6">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <ServiceCard s={s} index={i} wide={i < 2} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Compass */}
      <section className="border-y border-line bg-surface-2/60 py-16 sm:py-24" id="start">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.2fr] lg:items-center">
          <div>
            <Heading eyebrow="Not sure where to start?" title="Three questions. One clear starting point." lead="Most people arrive with a problem, not a service name. Answer three questions and we will tell you which team can help, and what the first conversation covers." />
          </div>
          <Compass />
        </Container>
      </section>

      {/* Why */}
      <section className="py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading eyebrow="Why Reva Gratias" title="The depth of a large firm. The attention of a boutique." lead="We built the firm we wished existed when we were on the client side: senior, numerate, candid, and paid for outcomes." />
            <div className="mt-8"><Button href="/about" variant="secondary" arrow>About the firm</Button></div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-line bg-surface p-7 shadow-[var(--shadow)]">
                  <span className="font-display text-3xl font-semibold text-brass">0{i + 1}</span>
                  <h3 className="mt-4 font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Process: a rail that fills as you scroll */}
      <section className="border-y border-line bg-surface-2/60 py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading eyebrow="How we work" title="From first conversation to handover, in four steps." lead="Fixed scope, a named partner, and a handover that leaves your team owning the result." />
          </div>
          <ol className="rail relative space-y-5 pl-10">
            {process.map((p) => (
              <li key={p.step} className="relative">
                <span className="rail-dot absolute -left-10 top-7 grid h-7 w-7 place-items-center rounded-full border-2 border-brass-fill bg-bg text-[0.65rem] font-bold text-brass" aria-hidden>{p.step}</span>
                <Reveal className="rounded-2xl border border-line bg-surface p-7 shadow-[var(--shadow)]">
                  <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Impact replay */}
      <section className="py-16 sm:py-24" id="impact">
        <Container>
          <Heading eyebrow="Impact replay" title="Watch an engagement move the numbers." lead="Pick an engagement and drag through eighteen months. Every metric starts where the client started." />
          <div className="mt-12"><ImpactReplay /></div>
        </Container>
      </section>

      {/* Estate index */}
      <section className="border-y border-line bg-surface-2/50 py-16 sm:py-24" id="index">
        <Container>
          <Heading eyebrow="Reva Estate Index" title="Feel the market, quarter by quarter." lead="An interactive look at rents, vacancy and yields in the cities we advise in. Pick a city and a measure, then scrub through time." />
          <div className="mt-12"><EstateIndex /></div>
        </Container>
      </section>

      {/* Work */}
      <section className="py-4 pb-16 sm:pb-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading eyebrow="Selected work" title="Outcomes, not just recommendations." />
            <Button href="/work" variant="secondary" arrow>All engagements</Button>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {cases.slice(0, 3).map((c, i) => (
              <Reveal key={c.slug} delay={i * 90}>
                <Spot className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 shadow-[var(--shadow)]"><article className="flex h-full flex-col">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brass">{c.service}</p>
                  <h3 className="mt-3 font-display text-2xl leading-tight">{c.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{c.summary}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5">
                    {c.results.map((r) => (
                      <div key={r.l}><dd className="font-display text-xl text-brass">{r.v}</dd><dt className="mt-1 text-[0.7rem] leading-snug text-muted">{r.l}</dt></div>
                    ))}
                  </dl>
                </article></Spot>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Calculator */}
      <section className="border-y border-line bg-surface-2/50 py-16 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading eyebrow="Try it yourself" title="Model a commercial property in seconds." lead="Move the sliders and see yield, debt cover and levered IRR update live. The same logic sits behind our underwriting." />
            <Button href="/tools/roi-calculator" variant="secondary" arrow>Open full calculator</Button>
          </div>
          <div className="mt-12"><RoiCalculator compact /></div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24">
        <Container>
          <Heading eyebrow="In their words" title="What clients say after the engagement ends." />
          <div className="mt-12"><Testimonials /></div>
        </Container>
      </section>

      {/* Insights */}
      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading eyebrow="Insights" title="Thinking from our desks." />
            <Button href="/insights" variant="secondary" arrow>All insights</Button>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {latest.map((p, i) => (<Reveal key={p.slug} delay={i * 90}><PostCard p={p} /></Reveal>))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="pb-4">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Heading eyebrow="FAQ" title="Questions we hear most." lead="Anything else? Write to us and a partner will reply within one working day." />
          <Faq items={faqs} />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
