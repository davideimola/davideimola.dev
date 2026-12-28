import Link from "next/link";
import { formatDayMonth, formatDayMonthYear } from "../../lib/dates";
import type { ResolvedSeries } from "../../lib/series";

// A series in progress on the unfiltered /blog: one line. Its published parts
// are already on the page (the feature, the archive), so this only says that
// they belong together and when the next one lands. The parts are one click
// away, on ?series=.
export function SeriesLine({ series }: { series: ResolvedSeries }) {
  const next = series.parts.find((part) => !part.slug);
  const out = series.parts.filter((part) => part.slug).length;
  return (
    <p className="mt-10 md:mt-12 mb-0 pt-5 border-t border-border flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
      <span className="font-sans text-[17px] text-fg-muted">
        A series in progress:{" "}
        <Link
          href={`/blog?series=${series.slug}`}
          className="font-semibold text-fg border-b border-fg-subtle no-underline hover:text-accent hover:border-accent transition-colors duration-150"
        >
          {series.title}
        </Link>
      </span>
      <span className="font-mono text-[13px] text-fg-subtle">
        {out} of {series.parts.length} out{next && ` · next ${formatDayMonth(next.date)}`}
      </span>
    </p>
  );
}

// The parts still to come, at the top of ?series=: the published ones are the
// list right below, so only what that list cannot show is here.
export function SeriesUpcoming({ series }: { series: ResolvedSeries }) {
  const upcoming = series.parts.filter((part) => !part.slug);
  if (upcoming.length === 0) return null;
  return (
    <section
      aria-label="Still to come"
      className="mt-10 pt-5 border-t border-rule grid grid-cols-1 lg:grid-cols-[200px_minmax(0,1fr)] gap-2 lg:gap-10"
    >
      <h2 className="m-0 font-sans font-bold text-[20px] tracking-[-0.02em] text-fg">
        Still to come
      </h2>
      <ol className="list-none m-0 p-0 flex flex-col">
        {upcoming.map((part) => (
          <li
            key={part.number}
            className="flex flex-col gap-1 py-3 first:pt-0 border-b last:border-b-0 border-border"
          >
            <span className="font-sans text-[17px] md:text-[19px] tracking-[-0.015em] text-fg-muted">
              {part.title}
            </span>
            <span className="font-mono text-[12px] text-fg-subtle">
              Part {part.number} of {series.parts.length} · {formatDayMonthYear(part.date)}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
