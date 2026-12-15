"use client";

import Giscus from "@giscus/react";
import Image from "next/image";
import type { ReactNode } from "react";
import { formatDate, formatShortDate } from "../../lib/dates";
import type { Discussion } from "../../lib/devto-discussion";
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

interface PostCommentsProps {
  /** The post's discussion on dev.to, read on the server; null when there is none to show. */
  discussion: Discussion | null;
}

// The conversation under a post (docs/adr/0008-*), in one section: first what
// readers already say on dev.to, to read, then the Giscus thread here, to write.
export function PostComments({ discussion }: PostCommentsProps) {
  const theme = useResolvedTheme();
  const giscus = Boolean(REPO_ID && CATEGORY_ID);
  if (!giscus && !discussion) return null;

  return (
    <section className="mt-12">
      <SectionHeader title="Comments" tilt={2} className="mb-6" />
      <div className="flex flex-col gap-6">
        {discussion && <DevtoPlace discussion={discussion} />}
        {giscus && (
          <Place name="HERE" label="Comments on this site" detail="needs a GitHub account">
            <div className="px-4 sm:px-5 py-5">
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
            </div>
          </Place>
        )}
      </div>
    </section>
  );
}
