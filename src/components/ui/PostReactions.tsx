import Image from "next/image";
import { formatDate, formatShortDate } from "../../lib/dates";
import type { Discussion } from "../../lib/devto-discussion";
import { ShareButtons } from "./ShareButtons";

interface PostReactionsProps {
  slug: string;
  title: string;
  /** What readers say under the Syndicated copy on dev.to; null shows only the share row. */
  discussion: Discussion | null;
}

const kicker = "font-mono text-[12px] text-fg-subtle tracking-[0.06em]";

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

// The first thing under a post (docs/adr/0008-*): pass it on, and see who is
// already talking about it on dev.to. The comments there are plain excerpts,
// each linking to itself; the conversation stays where it happens.
export function PostReactions({ slug, title, discussion }: PostReactionsProps) {
  return (
    <div className="mt-14 pt-2 border-t border-rule">
      <ShareButtons slug={slug} title={title} />

      {discussion?.state === "pending" && (
        <p className={`mt-6 mb-0 ${kicker}`}>
          ON DEV.TO · the discussion opens {formatDate(discussion.opensOn)}
        </p>
      )}

      {discussion?.state === "open" && (
        <section aria-label="Discussion on dev.to" className="mt-8 border border-border bg-surface">
          <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 sm:px-5 py-3 border-b border-border">
            <span className={kicker}>ON DEV.TO</span>
            <span className="font-mono text-[13px] text-fg-muted">
              {plural(discussion.reactions, "reaction")} · {plural(discussion.comments, "comment")}
            </span>
          </header>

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
        </section>
      )}
    </div>
  );
}
