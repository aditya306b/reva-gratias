import type { Metadata } from "next";
import { Container, PageHero, CtaBand } from "@/components/ui";
import { PostCard } from "@/components/cards";
import { InsightsExplorer } from "@/components/insights-explorer";
import { NewsletterForm } from "@/components/newsletter-form";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Insights",
  description: "Articles on commercial real estate, growth strategy, management, investment and leadership from the Reva Gratias partners.",
  alternates: { canonical: "/insights" },
};

export default function Insights() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const featured = sorted.find((p) => p.featured) ?? sorted[0];
  const rest = sorted.filter((p) => p.slug !== featured.slug);
  return (
    <>
      <PageHero eyebrow="Insights" title={<>Notes on estate, capital and <span className="text-brass">leadership</span>.</>} lead="Practical thinking from the people doing the work. No jargon, no fluff." />
      <section className="py-14 sm:py-20">
        <Container>
          <h2 className="sr-only">Featured article</h2>
          <PostCard p={featured} large />
          <div className="mt-16"><h2 className="sr-only">All articles</h2><InsightsExplorer posts={rest} /></div>
        </Container>
      </section>
      <section className="border-t border-line bg-surface-2/50 py-16">
        <Container className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">Get The Reva Letter.</h2>
            <p className="mt-3 max-w-md text-muted">One considered email a month on estate, capital and leadership.</p>
          </div>
          <div className="max-w-md"><NewsletterForm /></div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
