"use client";

import Giscus from "@giscus/react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { formatDate, formatShortDate } from "../../lib/dates";
import type { Discussion } from "../../lib/devto-discussion";
import { PrototypeSwitcher } from "./PrototypeSwitcher";
import { SectionHeader } from "./SectionHeader";
import { useResolvedTheme } from "./ThemeToggle";

// Configure via environment variables:
//   NEXT_PUBLIC_GISCUS_REPO_ID   — from https://giscus.app
//   NEXT_PUBLIC_GISCUS_CATEGORY_ID — from https://giscus.app
const REPO_ID = process.env.NEXT_PUBLIC_GISCUS_REPO_ID ?? "";
const CATEGORY_ID = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID ?? "";

// The theme CSS is built from the brand tokens and served by a route per site
// theme (src/lib/giscus-theme.ts). The widget lives in its own iframe, so it
// follows the toggle through this prop.
function themeUrl(theme: "light" | "dark"): string {
  const origin = typeof window !== "undefined" ? window.location.origin : "https://davideimola.dev";
  return `${origin}/giscus-theme${theme === "dark" ? "-dark" : ""}.css`;
}

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

/**
 * One place where a post is discussed: a hairline frame whose header names the
 * place on the left and a detail on the right. The two places share it, so
 * they read as two windows on one conversation.
 */
function Place({
  name,
  detail,
  label,
  children,
}: {
  name: string;
  detail: ReactNode;
  label: string;
  children?: ReactNode;
}) {
  return (
    <section aria-label={label} className="border border-border">
      <header
        className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 sm:px-5 py-3 bg-surface ${
          children ? "border-b border-border" : ""
        }`}
      >
        <span className="font-mono text-[12px] text-fg-subtle tracking-[0.06em]">{name}</span>
        <span className="font-mono text-[13px] text-fg-muted">{detail}</span>
      </header>
      {children}
    </section>
  );
}

/** What readers say under the Syndicated copy on dev.to: plain excerpts, each linking out. */
export function DevtoPlace({ discussion }: { discussion: Discussion }) {
  if (discussion.state === "pending") {
    return (
      <Place
        name="ON DEV.TO"
        label="Discussion on dev.to"
        detail={`opens ${formatDate(discussion.opensOn)}`}
      />
    );
  }

  return (
    <Place
      name="ON DEV.TO"
      label="Discussion on dev.to"
      detail={`${plural(discussion.reactions, "reaction")} · ${plural(discussion.comments, "comment")}`}
    >
      {discussion.latest.length > 0 && (
        <ul className="list-none m-0 p-0">
          {discussion.latest.map((c) => (
            <li key={c.id} className="border-b border-border">
              <a
                href={c.url}
                className="group flex items-start gap-3 px-4 sm:px-5 py-4 no-underline"
              >
                {/* Through next/image, so the reader's browser fetches it from this
                    site; black and white like every photo of a person (brand.md) */}
                <Image
                  src={c.author.avatar}
                  alt=""
                  width={32}
                  height={32}
                  className="size-8 shrink-0 rounded-full object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-300"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-sans font-semibold text-[15px] text-fg group-hover:text-accent transition-colors duration-150">
                      {c.author.name}
                    </span>
                    <span className="font-mono text-[12px] text-fg-subtle">
                      {formatShortDate(c.createdAt)}
                    </span>
                  </div>
                  <p className="m-0 mt-1 text-[15px] leading-[1.5] text-fg-muted line-clamp-2">
                    {c.excerpt}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
      <a
        href={discussion.url}
        className="block px-4 sm:px-5 py-3 font-mono text-[13px] text-fg no-underline hover:text-accent transition-colors duration-150"
      >
        {discussion.comments > discussion.latest.length
          ? `Read all ${discussion.comments} and join in on dev.to →`
          : "Join the conversation on dev.to →"}
      </a>
    </Place>
  );
}

// ── PROTOTYPE (branch prototype/post-comments-layout): ?variant=cards|list|quote ──

function GiscusThread() {
  const theme = useResolvedTheme();
  return (
    <Giscus
      repo="davideimola/davideimola.dev"
      repoId={REPO_ID}
      category="Announcements"
      categoryId={CATEGORY_ID}
      mapping="pathname"
      strict="0"
      reactionsEnabled="0"
      emitMetadata="0"
      inputPosition="top"
      theme={themeUrl(theme ?? "light")}
      lang="en"
      loading="lazy"
    />
  );
}

const meta = "font-mono text-[13px] text-fg-subtle";
const metaLink =
  "font-mono text-[13px] text-fg underline underline-offset-4 decoration-1 hover:text-accent transition-colors duration-150";

function Avatar({ src, size }: { src: string; size: number }) {
  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-full object-cover grayscale bg-surface"
    />
  );
}

/** Variant "list": the same content, no frames, hairlines only. */
function ListView({ discussion, giscus }: { discussion: Discussion | null; giscus: boolean }) {
  return (
    <>
      {discussion?.state === "pending" && (
        <p className={`m-0 mb-10 ${meta}`}>
          ON DEV.TO · the discussion opens {formatDate(discussion.opensOn)}
        </p>
      )}
      {discussion?.state === "open" && (
        <div className="mb-12">
          <p className={`m-0 ${meta}`}>
            ON DEV.TO · {plural(discussion.reactions, "reaction")} ·{" "}
            {plural(discussion.comments, "comment")}
          </p>
          <ul className="list-none m-0 mt-2 p-0">
            {discussion.latest.slice(0, 3).map((c) => (
              <li key={c.id} className="border-b border-border">
                <a href={c.url} className="group flex items-start gap-3 py-4 no-underline">
                  <Avatar src={c.author.avatar} size={28} />
                  <p className="m-0 text-[15px] leading-[1.5] text-fg-muted line-clamp-2">
                    <span className="font-semibold text-fg group-hover:text-accent transition-colors duration-150">
                      {c.author.name}
                    </span>{" "}
                    {c.excerpt}
                  </p>
                </a>
              </li>
            ))}
          </ul>
          <a href={discussion.url} className={`inline-block mt-4 ${metaLink}`}>
            Read all {discussion.comments} on dev.to →
          </a>
        </div>
      )}
      {giscus && (
        <>
          <p className={`m-0 mb-4 ${meta}`}>
            {discussion ? "Or leave yours here" : "Leave yours here"} · needs a GitHub account
          </p>
          <GiscusThread />
        </>
      )}
    </>
  );
}

/** Variant "quote": a facepile, one comment set as a quote, then Giscus unframed. */
function QuoteView({ discussion, giscus }: { discussion: Discussion | null; giscus: boolean }) {
  const open = discussion?.state === "open" ? discussion : null;
  const quoted = open?.latest[0];
  return (
    <>
      {discussion?.state === "pending" && (
        <p className={`m-0 mb-10 ${meta}`}>
          The discussion opens on dev.to on {formatDate(discussion.opensOn)}.
        </p>
      )}
      {open && (
        <div className="mb-12">
          <a
            href={open.url}
            className="group inline-flex flex-wrap items-center gap-x-4 gap-y-2 no-underline"
          >
            {open.latest.length > 0 && (
              <span className="flex">
                {open.latest.map((c, i) => (
                  <span
                    key={c.id}
                    className={`rounded-full ring-2 ring-bg ${i > 0 ? "-ml-2.5" : ""}`}
                  >
                    <Avatar src={c.author.avatar} size={32} />
                  </span>
                ))}
              </span>
            )}
            <span className="font-sans text-[17px] text-fg group-hover:text-accent transition-colors duration-150">
              {open.comments > 0
                ? `${plural(open.comments, "comment")} on dev.to`
                : `${plural(open.reactions, "reaction")} on dev.to`}{" "}
              →
            </span>
          </a>
          {quoted && (
            <figure className="m-0 mt-8">
              <blockquote className="relative m-0 pl-7 font-sans font-semibold text-fg text-[20px] sm:text-[22px] leading-[1.35] tracking-[-0.02em] before:content-[''] before:absolute before:left-0 before:top-[0.45em] before:size-3 before:rounded-[2px] before:bg-fg">
                <a
                  href={quoted.url}
                  className="text-fg no-underline hover:text-accent transition-colors duration-150"
                >
                  “{quoted.excerpt}”
                </a>
              </blockquote>
              <figcaption className={`mt-3 pl-7 ${meta}`}>
                {quoted.author.name}, {formatShortDate(quoted.createdAt)}
              </figcaption>
            </figure>
          )}
        </div>
      )}
      {giscus && (
        <>
          <p className={`m-0 mb-4 ${meta}`}>
            {discussion ? "Leave yours here" : "Leave a comment"} · needs a GitHub account
          </p>
          <GiscusThread />
        </>
      )}
    </>
  );
}

const VARIANTS = [
  { key: "cards", name: "Twin cards" },
  { key: "list", name: "Plain list" },
  { key: "quote", name: "Facepile and quote" },
];

interface PostCommentsProps {
  /** The post's discussion on dev.to, read on the server; null when there is none to show. */
  discussion: Discussion | null;
}

// The conversation under a post (docs/adr/0008-*), in one section: first what
// readers already say on dev.to, to read, then the Giscus thread here, to write.
export function PostComments({ discussion: full }: PostCommentsProps) {
  const variant = useSearchParams().get("variant") ?? "cards";
  // ?devto=pending previews the days before the copy exists
  const pendingPreview = useSearchParams().get("devto") === "pending";
  const discussion: Discussion | null = pendingPreview
    ? { state: "pending", opensOn: "2026-12-18" }
    : full;
  const giscus = Boolean(REPO_ID && CATEGORY_ID);
  if (!giscus && !discussion) return null;

  const cards =
    discussion?.state === "open"
      ? { ...discussion, latest: discussion.latest.slice(0, 3) }
      : discussion;

  return (
    <section className="mt-12">
      <SectionHeader title="Comments" tilt={2} className="mb-6" />
      {variant === "list" && <ListView discussion={discussion} giscus={giscus} />}
      {variant === "quote" && <QuoteView discussion={discussion} giscus={giscus} />}
      {variant === "cards" && (
        <div className="flex flex-col gap-6">
          {cards && <DevtoPlace discussion={cards} />}
          {giscus && (
            <Place name="HERE" label="Comments on this site" detail="needs a GitHub account">
              <div className="px-4 sm:px-5 py-5">
                <GiscusThread />
              </div>
            </Place>
          )}
        </div>
      )}
      <PrototypeSwitcher variants={VARIANTS} />
    </section>
  );
}
