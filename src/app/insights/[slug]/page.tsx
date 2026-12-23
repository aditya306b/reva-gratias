import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, CtaBand } from "@/components/ui";
import { PostCard } from "@/components/cards";
import { ReadingProgress } from "@/components/reading-progress";
import { NewsletterForm } from "@/components/newsletter-form";
import { Clock } from "@/components/icons";
import { posts, getPost, formatDate } from "@/data/posts";
import { site } from "@/data/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/insights/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.date, authors: [p.author] },
  };
}

const idOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function Post({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const toc = p.body.filter((b) => b.t === "h2").map((b) => ({ id: idOf((b as { v: string }).v), label: (b as { v: string }).v }));
  const related = posts.filter((x) => x.slug !== p.slug && x.category === p.category).concat(posts.filter((x) => x.slug !== p.slug && x.category !== p.category)).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    author: { "@type": "Person", name: p.author },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ReadingProgress />
      <article id="article">
        <header className="border-b border-line">
          <Container className="max-w-4xl py-16 sm:py-24">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
              <Link href="/insights" className="hover:text-brass">Insights</Link> <span aria-hidden>/</span> <span>{p.category}</span>
            </nav>
            <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brass">{p.category}</span>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] tracking-tight sm:text-6xl">{p.title}</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted">{p.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              <span className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-on-primary">{p.author.split(" ").map((n) => n[0]).join("")}</span><span className="font-medium text-ink">{p.author}</span></span>
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" /> {p.mins} min read</span>
            </div>
          </Container>
        </header>

        <Container className="grid max-w-6xl gap-12 py-14 lg:grid-cols-[14rem_1fr]">
          <aside className="hidden lg:block">
            <nav aria-label="Table of contents" className="sticky top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">On this page</p>
              <ul className="mt-4 grid gap-3 border-l border-line pl-4 text-sm">
                {toc.map((t) => (<li key={t.id}><a href={`#${t.id}`} className="text-muted transition hover:text-ink">{t.label}</a></li>))}
              </ul>
            </nav>
          </aside>
          <div className="prose-rg max-w-2xl">
            {p.body.map((b, i) => {
              if (b.t === "h2") return <h2 key={i} id={idOf(b.v)}>{b.v}</h2>;
              if (b.t === "p") return <p key={i}>{b.v}</p>;
              if (b.t === "ul") return <ul key={i}>{b.v.map((li) => (<li key={li}>{li}</li>))}</ul>;
              return <blockquote key={i}>{b.v}</blockquote>;
            })}
            <hr className="my-12 border-line" />
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="!mt-0 font-display text-2xl">Enjoyed this? Get the next one.</h2>
              <p className="!mb-0 mt-2 text-sm">The Reva Letter: one considered email a month.</p>
              <div className="max-w-md"><NewsletterForm /></div>
            </div>
          </div>
        </Container>
      </article>

      <section className="border-t border-line bg-surface-2/50 py-16">
        <Container>
          <h2 className="font-display text-3xl">Keep reading</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">{related.map((r) => (<PostCard key={r.slug} p={r} />))}</div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
