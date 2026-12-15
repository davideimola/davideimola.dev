import type { BlogPost } from "../../lib/content";

interface PostNavigationProps {
  prev: BlogPost | null;
  next: BlogPost | null;
}

// The chronological neighbours, one quiet line under the related posts
// (docs/adr/0008-*): a date is a weak reason to read something next, so it
// no longer takes two cards.
export function PostNavigation({ prev, next }: PostNavigationProps) {
  if (!prev && !next) return null;

  const linkCls = "group min-w-0 no-underline";
  return (
    <nav
      aria-label="Older and newer posts"
      className="mt-8 flex flex-col sm:flex-row sm:justify-between gap-2 font-mono text-[13px]"
    >
      {prev ? (
        <a href={`/blog/${prev.slug}`} className={linkCls}>
          <span className="text-fg-subtle tracking-[0.06em]">OLDER</span>{" "}
          <span className="text-fg-muted group-hover:text-accent transition-colors duration-150">
            {prev.title}
          </span>
        </a>
      ) : (
        <span />
      )}
      {next && (
        <a href={`/blog/${next.slug}`} className={`${linkCls} sm:text-right`}>
          <span className="text-fg-subtle tracking-[0.06em]">NEWER</span>{" "}
          <span className="text-fg-muted group-hover:text-accent transition-colors duration-150">
            {next.title}
          </span>
        </a>
      )}
    </nav>
  );
}
