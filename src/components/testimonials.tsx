import { testimonials } from "@/data/testimonials";
import { Quote } from "./icons";

export function Testimonials() {
  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 [scrollbar-width:thin]" role="list" aria-label="Client testimonials" tabIndex={0}>
      {testimonials.map((t) => (
        <figure key={t.name} role="listitem" className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-line bg-surface p-7 shadow-[var(--shadow)] sm:w-[26rem]">
          <Quote className="h-8 w-8 text-brass-fill" />
          <blockquote className="mt-5 flex-1 font-display text-xl leading-snug">{t.quote}</blockquote>
          <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-on-primary">{t.name.split(" ").map((n) => n[0]).join("")}</span>
            <span className="text-sm"><span className="block font-semibold">{t.name}</span><span className="text-muted">{t.role}</span></span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
