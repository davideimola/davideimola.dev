"use client";

// WRITING on the home. The list drives the pile: point at (or focus) a title
// and its cover comes to the top. The list alone still does the whole job.
import { useState } from "react";
import type { ResolvedSeries } from "../../lib/series";
import { ButtonLink } from "../ui/Button";
import { PaperStack } from "../ui/PaperStack";
import { Tape } from "../ui/Tape";
import { HOME_H2, HOME_ROW, HOME_ROW_META, HOME_ROW_TITLE, HOME_SECTION } from "./home-styles";
import { SeriesLine } from "./SeriesInProgress";

export interface WritingRow {
  slug: string;
  title: string;
  cover: string;
  meta: string;
}

export function WritingSection({
  posts,
  total,
  series = [],
}: {
  posts: WritingRow[];
  total: number;
  /** The series with parts still to come, each on a line under the posts. */
  series?: ResolvedSeries[];
}) {
  const [active, setActive] = useState(0);
  return (
    <section className={HOME_SECTION}>
      <div className="border-t border-rule pt-7 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col items-start gap-4">
            <Tape tilt={0}>Writing</Tape>
            <h2 className={HOME_H2}>Latest posts</h2>
          </div>
          <ButtonLink variant="link" href="/blog">
            All {total} posts
          </ButtonLink>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-x-12 gap-y-7 items-center">
          <ul className="m-0 p-0 w-full list-none border-t border-rule">
            {posts.map((p, i) => (
              <li key={p.slug} className="border-b border-border">
                <a
                  href={`/blog/${p.slug}`}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onFocus={() => setActive(i)}
                  className={HOME_ROW}
                >
                  <span data-post-title="" className={`w-fit ${HOME_ROW_TITLE}`}>
                    {p.title}
                  </span>
                  <span className={HOME_ROW_META}>{p.meta}</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`/blog/${posts[active].slug}`}
            tabIndex={-1}
            aria-label={`Open ${posts[active].title}`}
            onClick={(e) => {
              // On touch the pile is leafed through with a tap; the list opens posts.
              if (!matchMedia("(hover: hover)").matches) {
                e.preventDefault();
                setActive((active + 1) % posts.length);
              }
            }}
            className="block max-lg:order-first"
            data-cover-for={`/blog/${posts[active].slug}`}
          >
            <PaperStack
              covers={posts.map((p) => p.cover)}
              active={active}
              className="w-[95%] aspect-video"
            />
          </a>
        </div>
        {series.map((s) => (
          <SeriesLine key={s.slug} series={s} />
        ))}
      </div>
    </section>
  );
}
