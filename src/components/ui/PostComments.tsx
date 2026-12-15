"use client";

import Giscus from "@giscus/react";
import Image from "next/image";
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

const meta = "font-mono text-[13px] text-fg-subtle";

/** What readers say on dev.to: their faces, the count, and one comment set as a quote. */
export function DevtoDiscussion({ discussion }: { discussion: Discussion }) {
  if (discussion.state === "pending") {
    return (
      <p className={`m-0 mb-10 ${meta}`}>
        The discussion opens on dev.to on {formatDate(discussion.opensOn)}.
      </p>
    );
  }

  const { quote } = discussion;
  return (
    <div className="mb-12">
      <a
        href={discussion.url}
        className="group inline-flex flex-wrap items-center gap-x-4 gap-y-2 no-underline"
      >
        {discussion.people.length > 0 && (
          <span className="flex">
            {discussion.people.map((person, i) => (
              <span
                key={person.username}
                className={`rounded-full ring-2 ring-bg ${i > 0 ? "-ml-2.5" : ""}`}
              >
                {/* Through next/image, so the reader's browser fetches it from this
                    site; black and white like every photo of a person (brand.md) */}
                <Image
                  src={person.avatar}
                  alt=""
                  width={32}
                  height={32}
                  className="size-8 rounded-full object-cover grayscale bg-surface"
                />
              </span>
            ))}
          </span>
        )}
        {/* The brand's text link: ink with an ink rule under it, red on hover */}
        <span className="font-sans text-[17px] text-fg border-b border-fg group-hover:text-accent group-hover:border-accent transition-colors duration-150">
          {discussion.comments > 0
            ? `${plural(discussion.comments, "comment")} on dev.to`
            : `${plural(discussion.reactions, "reaction")} on dev.to`}
        </span>
      </a>

      {quote && (
        <figure className="m-0 mt-8">
          {/* The site's quote: large, sans, an ink square instead of a side bar */}
          <blockquote className="relative m-0 pl-7 font-sans font-semibold text-fg text-[20px] sm:text-[22px] leading-[1.35] tracking-[-0.02em] before:content-[''] before:absolute before:left-0 before:top-[0.45em] before:size-3 before:rounded-[2px] before:bg-fg">
            <a
              href={quote.url}
              className="text-fg no-underline hover:text-accent transition-colors duration-150"
            >
              “{quote.text}”
            </a>
          </blockquote>
          <figcaption className={`mt-3 pl-7 ${meta}`}>
            {quote.author.name}, {formatShortDate(quote.createdAt)}
          </figcaption>
        </figure>
      )}
    </div>
  );
}

interface PostCommentsProps {
  /** The post's discussion on dev.to, read on the server; null when there is none to show. */
  discussion: Discussion | null;
}

// The conversation under a post (docs/adr/0008-*), in one section with no
// frames: first what readers already say on dev.to, to read, then the Giscus
// thread here, to write.
export function PostComments({ discussion }: PostCommentsProps) {
  const theme = useResolvedTheme();
  const giscus = Boolean(REPO_ID && CATEGORY_ID);
  if (!giscus && !discussion) return null;

  return (
    <section className="mt-12">
      <SectionHeader title="Comments" tilt={2} className="mb-6" />
      {discussion && <DevtoDiscussion discussion={discussion} />}
      {giscus && (
        <>
          <p className={`m-0 mb-4 ${meta}`}>
            {discussion ? "Leave yours here" : "Leave a comment"} · needs a GitHub account
          </p>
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
        </>
      )}
    </section>
  );
}
