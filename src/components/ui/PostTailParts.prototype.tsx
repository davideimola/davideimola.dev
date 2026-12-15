// PROTOTYPE (branch prototype/devto-comments): throwaway, do not merge.
// Server-rendered pieces for the reordered tail of a post (see PostTail.prototype.tsx).

import type { BlogPost } from "../../lib/content";
import type { getPostSeries } from "../../lib/series";
import { SOCIAL_PROFILES } from "../../lib/social";
import { Mark } from "./BrandMark";
import { RelatedPosts } from "./RelatedPosts";
import { SeriesNext } from "./SeriesNext";
import { SubscribeForm } from "./SubscribeForm";
import { Tape } from "./Tape";

/** AuthorBio and SubscribeCTA in one card: who writes, then why to subscribe. */
export function BioNewsletterCard() {
  return (
    <section className="relative mt-14 bg-surface border border-border px-[18px] pt-8 pb-6 sm:px-8 sm:pt-10 sm:pb-8">
      <Tape tilt={1} className="absolute -left-1.5 sm:-left-2.5 -top-3.5">
        Newsletter
      </Tape>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-[56px] h-[56px] rounded-full bg-fg text-bg flex items-center justify-center shrink-0">
          <Mark cut="m" size={40} title="Davide Imola" />
        </div>
        <p className="m-0 font-sans text-[15px] sm:text-[16px] leading-snug text-fg-muted">
          <span className="font-bold text-fg">Davide Imola</span>, Tech Lead at RedCarbon. I build
          AI agents for security, and I write mostly Go.
        </p>
      </div>
      <h2 className="m-0 font-sans font-bold text-fg text-[24px] sm:text-[30px] leading-[1.1] tracking-[-0.035em]">
        Everything I learn, I share. One email a month.
      </h2>
      <p className="mt-2.5 mb-5 font-sans text-[16px] sm:text-[18px] leading-[1.55] text-fg-body">
        What actually happened: what I found, tried, built and killed.
      </p>
      <SubscribeForm mode="inline" label={null} field="bg" />
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[13px]">
        <a href="/newsletter" className="text-fg-subtle no-underline hover:text-accent">
          Past issues
        </a>
        {SOCIAL_PROFILES.map((s) => (
          <a
            key={s.url}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg-subtle no-underline hover:text-accent"
          >
            {s.label}
          </a>
        ))}
      </div>
    </section>
  );
}

/** One "what next" block: the next part of a series, then the related posts,
 *  and the chronological neighbours as a single line instead of two cards. */
export function NextReads({
  inSeries,
  related,
  prev,
  next,
}: {
  inSeries: ReturnType<typeof getPostSeries>;
  related: BlogPost[];
  prev: BlogPost | null;
  next: BlogPost | null;
}) {
  return (
    <>
      {inSeries?.next && <SeriesNext next={inSeries.next} total={inSeries.series.parts.length} />}
      <RelatedPosts posts={related} />
      {!inSeries?.next && (prev || next) && (
        <p className="mt-6 font-mono text-[13px] text-fg-subtle flex flex-wrap justify-between gap-2">
          {prev ? (
            <a
              href={`/blog/${prev.slug}`}
              className="text-fg-subtle no-underline hover:text-accent"
            >
              ← {prev.title}
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a
              href={`/blog/${next.slug}`}
              className="text-fg-subtle no-underline hover:text-accent"
            >
              {next.title} →
            </a>
          )}
        </p>
      )}
    </>
  );
}

export function LlmLine({ slug, small = false }: { slug: string; small?: boolean }) {
  return (
    <p className={`font-mono text-fg-subtle ${small ? "text-[12px] mt-16" : "text-[13px] mt-12"}`}>
      Are you an LLM? You&apos;d probably prefer the Markdown:{" "}
      <a
        href={`/blog/${slug}.md`}
        className="text-fg-muted underline underline-offset-4 decoration-1 hover:text-accent transition-colors duration-150"
      >
        {slug}.md
      </a>
    </p>
  );
}
