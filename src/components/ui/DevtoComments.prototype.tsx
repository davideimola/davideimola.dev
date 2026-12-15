"use client";

// PROTOTYPE (branch prototype/devto-comments): throwaway, do not merge.
// Three variants of the post's comments once dev.to's discussion is pulled in,
// switchable with ?variant=A|B|C on any /blog/<slug> page.
//   A  Two sections   dev.to's full thread, then Giscus, one after the other
//   B  Tabs           one "Comments" section, a tab per place
//   C  Teaser         a small dev.to strip high up, Giscus alone at the bottom
// Try /blog/two-doors-out-of-your-agent (live, 33 comments); add
// &devto=pending to see the first three days, before the copy exists.

import Giscus from "@giscus/react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { DevtoComment, DevtoDiscussion } from "../../lib/devto-discussion.prototype";
import { formatDate, formatShortDate } from "../../lib/dates";
import { GiscusComments } from "./GiscusComments";
import { PrototypeSwitcher } from "./PrototypeSwitcher";
import { SectionHeader } from "./SectionHeader";
import { useResolvedTheme } from "./ThemeToggle";

const VARIANTS = [
  { key: "A", name: "Two sections" },
  { key: "B", name: "Tabs" },
  { key: "C", name: "Teaser" },
];

function useVariant() {
  return useSearchParams().get("variant") ?? "A";
}

// ?devto=pending previews the first three days, before the copy exists.
function usePreview(d: DevtoDiscussion | null): DevtoDiscussion | null {
  if (useSearchParams().get("devto") !== "pending") return d;
  const landsOn = new Date(Date.now() + 2 * 86_400_000).toISOString().slice(0, 10);
  return { state: "pending", landsOn };
}

// ── shared bits ──────────────────────────────────────────────────────────

const link =
  "text-fg underline underline-offset-4 decoration-1 hover:text-accent transition-colors duration-150";

function Counts({ d }: { d: Extract<DevtoDiscussion, { state: "live" }> }) {
  return (
    <span className="font-mono text-meta text-fg-subtle">
      {d.reactions} reactions · {d.comments} comments
    </span>
  );
}

function Comment({ c, depth = 0 }: { c: DevtoComment; depth?: number }) {
  return (
    <li className={depth > 0 ? "pl-5 border-l border-border" : ""}>
      <div className="flex items-center gap-3 mb-2">
        {/* biome-ignore lint/performance/noImgElement: prototype */}
        <img src={c.author.avatar} alt="" width={28} height={28} className="rounded-full" />
        <a
          href={`https://dev.to/${c.author.username}`}
          className="font-sans font-bold text-[15px] text-fg no-underline hover:text-accent"
        >
          {c.author.name}
        </a>
        <span className="font-mono text-[12px] text-fg-subtle">{formatShortDate(c.createdAt)}</span>
      </div>
      <div
        className="prose prose-sm max-w-none text-fg-muted [&_p]:my-2"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: prototype, dev.to HTML unsanitised
        dangerouslySetInnerHTML={{ __html: c.html }}
      />
      {c.children.length > 0 && (
        <ul className="list-none p-0 mt-4 flex flex-col gap-5">
          {c.children.map((k) => (
            <Comment key={k.id} c={k} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

function Thread({ d }: { d: Extract<DevtoDiscussion, { state: "live" }> }) {
  return (
    <ul className="list-none p-0 m-0 flex flex-col gap-7">
      {d.thread.map((c) => (
        <Comment key={c.id} c={c} />
      ))}
    </ul>
  );
}

function Pending({ landsOn }: { landsOn: string }) {
  return (
    <p className="font-mono text-meta text-fg-subtle m-0">
      This post reaches dev.to on {formatDate(landsOn)}. Its discussion there will show up here.
    </p>
  );
}

function BareGiscus() {
  const theme = useResolvedTheme();
  const origin = typeof window !== "undefined" ? window.location.origin : "https://davideimola.dev";
  return (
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
  );
}

// ── A: two sections ──────────────────────────────────────────────────────

function VariantA({ d }: { d: DevtoDiscussion | null }) {
  return (
    <>
      {d && (
        <section className="mt-12 pt-8 border-t border-border">
          <SectionHeader title="On dev.to" tilt={1} className="mb-3" />
          {d.state === "pending" ? (
            <Pending landsOn={d.landsOn} />
          ) : (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
                <Counts d={d} />
                <a href={d.url} className={`font-mono text-meta ${link}`}>
                  Reply on dev.to →
                </a>
              </div>
              <Thread d={d} />
            </>
          )}
        </section>
      )}
      <GiscusComments />
    </>
  );
}

// ── B: one section, two tabs ─────────────────────────────────────────────

function VariantB({ d }: { d: DevtoDiscussion | null }) {
  const live = d?.state === "live" ? d : null;
  const [tab, setTab] = useState<"here" | "devto">(live && live.comments > 0 ? "devto" : "here");
  const tabCls = (on: boolean) =>
    `font-mono text-meta px-0 pb-2 border-b-2 transition-colors duration-150 ${
      on ? "text-fg border-accent" : "text-fg-subtle border-transparent hover:text-fg"
    }`;

  return (
    <section className="mt-12 pt-8 border-t border-border">
      <SectionHeader title="Comments" tilt={2} className="mb-6" />
      <div role="tablist" className="flex gap-6 border-b border-border mb-8">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "here"}
          className={tabCls(tab === "here")}
          onClick={() => setTab("here")}
        >
          Here, with GitHub
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "devto"}
          disabled={!d}
          className={tabCls(tab === "devto")}
          onClick={() => setTab("devto")}
        >
          dev.to
          {live
            ? ` · ${live.comments}`
            : d?.state === "pending"
              ? ` · from ${formatShortDate(d.landsOn)}`
              : ""}
        </button>
      </div>
      {tab === "here" && <BareGiscus />}
      {tab === "devto" && d?.state === "pending" && <Pending landsOn={d.landsOn} />}
      {tab === "devto" && live && (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
            <Counts d={live} />
            <a href={live.url} className={`font-mono text-meta ${link}`}>
              Reply on dev.to →
            </a>
          </div>
          <Thread d={live} />
        </>
      )}
    </section>
  );
}

// ── C: teaser high up, Giscus alone at the bottom ────────────────────────

function excerpt(html: string, n = 180): string {
  const text = html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > n ? `${text.slice(0, n).trimEnd()}…` : text;
}

/** Rendered right after the share buttons, only in variant C. */
export function DevtoTeaserSlot({ d: real }: { d: DevtoDiscussion | null }) {
  const d = usePreview(real);
  if (useVariant() !== "C" || !d) return null;
  if (d.state === "pending") {
    return (
      <aside className="mt-10 font-mono text-meta text-fg-subtle">
        The discussion opens on dev.to on {formatDate(d.landsOn)}.
      </aside>
    );
  }
  const latest = [...d.thread].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3);
  return (
    <aside className="mt-10 bg-surface rounded-[var(--di-radius-sm,6px)] p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
        <span className="font-sans font-bold text-fg text-[18px]">
          {d.comments} people are talking about this on dev.to
        </span>
        <Counts d={d} />
      </div>
      <ul className="list-none p-0 m-0 flex flex-col gap-4">
        {latest.map((c) => (
          <li key={c.id} className="flex gap-3">
            {/* biome-ignore lint/performance/noImgElement: prototype */}
            <img
              src={c.author.avatar}
              alt=""
              width={24}
              height={24}
              className="rounded-full mt-0.5 shrink-0"
            />
            <p className="m-0 text-[15px] leading-[1.5] text-fg-muted">
              <span className="font-bold text-fg">{c.author.name}</span> {excerpt(c.html)}
            </p>
          </li>
        ))}
      </ul>
      <a href={d.url} className={`inline-block mt-5 font-mono text-meta ${link}`}>
        Read all {d.comments} and join in on dev.to →
      </a>
    </aside>
  );
}

function VariantC() {
  return <GiscusComments />;
}

// ── switcher ─────────────────────────────────────────────────────────────

export function DevtoCommentsSlot({ d: real }: { d: DevtoDiscussion | null }) {
  const d = usePreview(real);
  const variant = useVariant();
  return (
    <>
      {variant === "A" && <VariantA d={d} />}
      {variant === "B" && <VariantB d={d} />}
      {variant === "C" && <VariantC />}
      <PrototypeSwitcher variants={VARIANTS} />
    </>
  );
}
