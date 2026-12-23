import type { Metadata } from "next";
import { Container, PageHero, CtaBand, Card } from "@/components/ui";
import { RoiCalculator } from "@/components/roi-calculator";

export const metadata: Metadata = {
  title: "Commercial Property Yield & IRR Calculator",
  description: "A free calculator for commercial real estate: gross and net yield, debt cover, cash-on-cash return and levered IRR.",
  alternates: { canonical: "/tools/roi-calculator" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Tools" title={<>Commercial property <span className="text-brass">yield &amp; IRR</span> calculator.</>} lead="Model an acquisition with rent, escalation, vacancy, debt and exit assumptions. Every number updates as you move a slider." />
      <section className="py-14 sm:py-20">
        <Container>
          <RoiCalculator />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <Card><h2 className="font-display text-xl">How it works</h2><p className="mt-2 text-sm leading-relaxed text-muted">Rent grows each year by your escalation rate, less vacancy and operating costs, to give net operating income. Debt service is a standard amortising loan. The sale is assumed at the end of your holding period.</p></Card>
            <Card><h2 className="font-display text-xl">What it leaves out</h2><p className="mt-2 text-sm leading-relaxed text-muted">Tax, GST, lease-up gaps, fit-out contributions and refinancing. Our underwriting models include these, and stress each one.</p></Card>
            <Card><h2 className="font-display text-xl">Want it done properly?</h2><p className="mt-2 text-sm leading-relaxed text-muted">Our investment team will underwrite a specific asset with base, upside and downside cases. Start with a free call.</p></Card>
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
