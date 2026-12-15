"use client";

// PROTOTYPE (branch prototype/devto-comments): throwaway, do not merge.
// Question: in what order should the blocks under a post go, now that dev.to's
// discussion joins them? Switch with ?variant= on any /blog/<slug> page:
//   now   today's order, for comparison
//   talk  react (share + dev.to) → comments → bio+newsletter → read next → LLM line
//   news  react (share + dev.to) → bio+newsletter → comments → read next → LLM line
// Add &devto=pending to see the first three days, before the dev.to copy exists.
// The first round (dev.to layouts A/B/C) is in commit f4e0386 on this branch.

import Giscus from "@giscus/react";
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { formatDate } from "../../lib/dates";
import type { DevtoDiscussion } from "../../lib/devto-discussion.prototype";
import { GiscusComments } from "./GiscusComments";
import { PrototypeSwitcher } from "./PrototypeSwitcher";
import { SectionHeader } from "./SectionHeader";
import { ShareButtons } from "./ShareButtons";
import { useResolvedTheme } from "./ThemeToggle";

const VARIANTS = [
  { key: "now", name: "Today's order" },
  { key: "talk", name: "Conversation first" },
  { key: "news", name: "Newsletter first" },
];

type Live = Extract<DevtoDiscussion, { state: "live" }>;

function usePreview(d: DevtoDiscussion | null): DevtoDiscussion | null {
  if (useSearchParams().get("devto") !== "pending") return d;
  const landsOn = new Date(Date.now() + 2 * 86_400_000).toISOString().slice(0, 10);
  return { state: "pending", landsOn };
}

function excerpt(html: string, n = 160): string {
  const text = html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > n ? `${text.slice(0, n).trimEnd()}…` : text;
}

const link =
  "text-fg underline underline-offset-4 decoration-1 hover:text-accent transition-colors duration-150";

// ── react: share + what dev.to is saying, right after the end mark ────────

function ReactStrip({
  d,
  slug,
  title,
}: {
  d: DevtoDiscussion | null;
  slug: string;
  title: string;
}) {
  const latest =
    d?.state === "live"
      ? [...d.thread].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3)
      : [];
  return (
    <div className="mt-14 pt-2 border-t border-rule">
      <ShareButtons slug={slug} title={title} />
      {d?.state === "pending" && (
        <p className="mt-5 mb-0 font-mono text-meta text-fg-subtle">
          The discussion opens on dev.to on {formatDate(d.landsOn)}.
        </p>
      )}
      {d?.state === "live" && (
        <div className="mt-6">
          <a href={d.url} className={`font-mono text-meta ${link}`}>
            {d.reactions} reactions · {d.comments} comments on dev.to →
          </a>
          {latest.length > 0 && (
            <ul className="list-none p-0 mt-4 mb-0 flex flex-col gap-3 border-l-2 border-border pl-4">
              {latest.map((c) => (
                <li key={c.id} className="flex gap-3">
                  {/* biome-ignore lint/performance/noImgElement: prototype */}
                  <img
                    src={c.author.avatar}
                    alt=""
                    width={22}
                    height={22}
                    className="rounded-full mt-0.5 shrink-0"
                  />
                  <p className="m-0 text-[15px] leading-[1.5] text-fg-muted">
                    <span className="font-bold text-fg">{c.author.name}</span> {excerpt(c.html)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

// ── comments: Giscus, with dev.to's count in the header ───────────────────

function Comments({ d }: { d: DevtoDiscussion | null }) {
  const theme = useResolvedTheme();
  const origin = typeof window !== "undefined" ? window.location.origin : "https://davideimola.dev";
  const live = d?.state === "live" && d.comments > 0 ? (d as Live) : null;
  return (
    <section className="mt-12 pt-8 border-t border-border">
      <SectionHeader
        title="Comments"
        tilt={2}
        className="mb-6"
        seeAllHref={live?.url}
        seeAllLabel={live ? `${live.comments} more on dev.to →` : undefined}
      />
      <Giscus
        repo="davideimola/davideimola.dev"
        repoId={process.env.NEXT_PUBLIC_GISCUS_REPO_ID ?? ""}
        category="Announcements"
        categoryId={process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID ?? ""}
        mapping="pathname"
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme={`${origin}/giscus-theme${theme === "dark" ? "-dark" : ""}.css`}
        lang="en"
        loading="lazy"
      />
    </section>
  );
}

// ── switcher ──────────────────────────────────────────────────────────────

export function PostTail(props: {
  devto: DevtoDiscussion | null;
  slug: string;
  title: string;
  // today's blocks
  llm: ReactNode;
  authorBio: ReactNode;
  subscribeCta: ReactNode;
  seriesOrNav: ReactNode;
  related: ReactNode;
  // new blocks
  llmSmall: ReactNode;
  bioNewsletter: ReactNode;
  nextReads: ReactNode;
}) {
  const variant = useSearchParams().get("variant") ?? "now";
  const d = usePreview(props.devto);

  let body: ReactNode;
  if (variant === "now") {
    body = (
      <>
        {props.llm}
        {props.authorBio}
        <ShareButtons slug={props.slug} title={props.title} />
        {props.subscribeCta}
        {props.seriesOrNav}
        {props.related}
        <GiscusComments />
      </>
    );
  } else if (variant === "news") {
    body = (
      <>
        <ReactStrip d={d} slug={props.slug} title={props.title} />
        {props.bioNewsletter}
        <Comments d={d} />
        {props.nextReads}
        {props.llmSmall}
      </>
    );
  } else {
    body = (
      <>
        <ReactStrip d={d} slug={props.slug} title={props.title} />
        <Comments d={d} />
        {props.bioNewsletter}
        {props.nextReads}
        {props.llmSmall}
      </>
    );
  }

  return (
    <>
      {body}
      <PrototypeSwitcher variants={VARIANTS} />
    </>
  );
}
