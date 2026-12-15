import Image from "next/image";
import { formatDate } from "../../lib/dates";
import type { Discussion } from "../../lib/devto-discussion";
import { ShareButtons } from "./ShareButtons";

interface PostReactionsProps {
  slug: string;
  title: string;
  /** What readers say under the Syndicated copy on dev.to; null shows only the share row. */
  discussion: Discussion | null;
}

const link =
  "text-fg underline underline-offset-4 decoration-1 hover:text-accent transition-colors duration-150";

// The first thing under a post (docs/adr/0008-*): pass it on, and see who is
// already talking about it on dev.to. The comments there are shown as plain
// excerpts with a link out; the conversation itself stays where it happens.
export function PostReactions({ slug, title, discussion }: PostReactionsProps) {
  return (
    <div className="mt-14 pt-2 border-t border-rule">
      <ShareButtons slug={slug} title={title} />

      {discussion?.state === "pending" && (
        <p className="mt-5 mb-0 font-mono text-meta text-fg-subtle">
          The discussion opens on dev.to on {formatDate(discussion.opensOn)}.
        </p>
      )}

      {discussion?.state === "open" && (
        <div className="mt-6">
          <a href={discussion.url} className={`font-mono text-meta ${link}`}>
            {discussion.reactions} {discussion.reactions === 1 ? "reaction" : "reactions"} ·{" "}
            {discussion.comments} {discussion.comments === 1 ? "comment" : "comments"} on dev.to →
          </a>
          {discussion.latest.length > 0 && (
            <ul className="list-none p-0 mt-4 mb-0 flex flex-col gap-3 border-l-2 border-border pl-4">
              {discussion.latest.map((c) => (
                <li key={c.id} className="flex gap-3">
                  {/* Through next/image, so the reader's browser fetches it from this site */}
                  <Image
                    src={c.author.avatar}
                    alt=""
                    width={22}
                    height={22}
                    className="rounded-full mt-0.5 shrink-0"
                  />
                  <p className="m-0 text-[15px] leading-[1.5] text-fg-muted">
                    <span className="font-bold text-fg">{c.author.name}</span> {c.excerpt}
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
