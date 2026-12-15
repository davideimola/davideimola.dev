import type { BlogPost } from "./content";
import { canonicalKey, SYNDICATION_DELAY_DAYS, SYNDICATION_START } from "./devto";
import { SITE_URL } from "./llms";

// What readers say under a post's Syndicated copy on dev.to, brought back under
// the post (docs/adr/0008-*). Read from dev.to's public API when the page is
// built and once an hour after, so a reader's browser never talks to dev.to.
// Only plain text leaves this module: no HTML from dev.to is rendered.

const API = "https://dev.to/api";
// The author's own articles, wherever published: the copies sit under the
// Playful Programming organisation, whose full list runs to megabytes.
const DEVTO_USERNAME = "davideimola";
const REVALIDATE_SECONDS = 3600;
/** How many commenters the facepile shows, and how many comments a quote is picked from. */
const RECENT = 5;
const FALLBACK_LENGTH = 160;
/** A quote is the opening sentences of a comment, within these lengths. */
const QUOTE_MIN = 40;
const QUOTE_MAX = 220;

export interface Commenter {
  name: string;
  username: string;
  avatar: string;
}

/** One comment, set as a quote under the post. */
export interface DiscussionQuote {
  /** The comment's permalink on dev.to. */
  url: string;
  createdAt: string;
  /** Whole opening sentences when one fits, else a cut marked with an ellipsis. */
  text: string;
  author: Commenter;
}

export type Discussion =
  /** The copy is not on dev.to yet: it lands on `opensOn` (YYYY-MM-DD). */
  | { state: "pending"; opensOn: string }
  | {
      state: "open";
      url: string;
      reactions: number;
      comments: number;
      /** The newest commenters, newest first, one face each. */
      people: Commenter[];
      quote: DiscussionQuote | null;
    };

/** The fields of a dev.to article this module reads. */
export interface DevtoListedArticle {
  id: number;
  url: string;
  canonical_url: string | null;
  public_reactions_count: number;
  comments_count: number;
}

/** The fields of a dev.to comment this module reads. */
export interface DevtoComment {
  id_code: string;
  created_at: string;
  body_html: string;
  user: { name: string; username: string; profile_image_90: string };
}

function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate.slice(0, 10)}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

/** A comment's HTML as one line of plain text. */
export function commentText(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
      if (code[0] !== "#") return ENTITIES[code.toLowerCase()] ?? whole;
      const n =
        code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : Number(code.slice(1));
      return Number.isFinite(n) ? String.fromCodePoint(n) : whole;
    })
    .replace(/\s+/g, " ")
    .trim();
}

/** Text cut at a word near `max`, the cut marked with an ellipsis. */
export function cutAtWord(text: string, max = FALLBACK_LENGTH): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).trimEnd()}…`;
}

/**
 * The opening sentences of a text, as many as it takes to reach `min`, or null
 * when they run past `max`: a quote is a whole thought or nothing.
 */
export function openingSentences(text: string, min = QUOTE_MIN, max = QUOTE_MAX): string | null {
  const sentences = text.match(/[^.!?]+[.!?]+["”')\]]*(?=\s|$)/g);
  if (!sentences) return text.length >= min && text.length <= max ? text : null;
  let out = "";
  for (const sentence of sentences) {
    out = `${out} ${sentence.trim()}`.trim();
    if (out.length > max) return null;
    if (out.length >= min) return out;
  }
  return null;
}

function toCommenter(c: DevtoComment): Commenter {
  return { name: c.user.name, username: c.user.username, avatar: c.user.profile_image_90 };
}

function newestFirst(comments: DevtoComment[]): DevtoComment[] {
  return [...comments].sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/** The newest commenters, one face each, leaving out the author answering them. */
export function recentPeople(comments: DevtoComment[], n = RECENT): Commenter[] {
  const seen = new Set<string>([DEVTO_USERNAME]);
  const people: Commenter[] = [];
  for (const c of newestFirst(comments)) {
    if (seen.has(c.user.username)) continue;
    seen.add(c.user.username);
    people.push(toCommenter(c));
    if (people.length === n) break;
  }
  return people;
}

/**
 * The comment to quote: among the newest few by someone other than the author,
 * the first that opens with a whole thought of quotable length; failing that,
 * the newest, cut at a word.
 */
export function pickQuote(comments: DevtoComment[], n = RECENT): DiscussionQuote | null {
  const recent = newestFirst(comments)
    .filter((c) => c.user.username !== DEVTO_USERNAME)
    .slice(0, n);
  if (recent.length === 0) return null;

  const toQuote = (c: DevtoComment, text: string): DiscussionQuote => ({
    url: `https://dev.to/${c.user.username}/comment/${c.id_code}`,
    createdAt: c.created_at,
    text,
    author: toCommenter(c),
  });

  for (const c of recent) {
    const whole = openingSentences(commentText(c.body_html));
    if (whole) return toQuote(c, whole);
  }
  return toQuote(recent[0], cutAtWord(commentText(recent[0].body_html)));
}

/** The post's Syndicated copy among the author's articles, if any. */
export function findCopy(
  articles: DevtoListedArticle[],
  slug: string
): DevtoListedArticle | undefined {
  const key = canonicalKey(`${SITE_URL}/blog/${slug}`);
  return articles.find((a) => canonicalKey(a.canonical_url) === key);
}

/**
 * What to say before a copy exists: when it opens, for a post the daily Action
 * will bring over, and nothing for one it never will or should have by now.
 */
export function pendingDiscussion(post: BlogPost, today: string): Discussion | null {
  if (post.draft || post.syndicate === false || post.date < SYNDICATION_START) return null;
  const opensOn = addDays(post.date, SYNDICATION_DELAY_DAYS);
  return opensOn > today ? { state: "pending", opensOn } : null;
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, { next: { revalidate: REVALIDATE_SECONDS } });
  if (!res.ok) throw new Error(`dev.to ${path}: ${res.status}`);
  return res.json() as Promise<T>;
}

/** The post's discussion on dev.to, or null when there is nothing to show. */
export async function getDiscussion(post: BlogPost): Promise<Discussion | null> {
  try {
    const articles = await getJson<DevtoListedArticle[]>(
      `/articles?username=${DEVTO_USERNAME}&per_page=1000`
    );
    const copy = findCopy(articles, post.slug);
    if (!copy) return pendingDiscussion(post, new Date().toISOString().slice(0, 10));

    const comments = copy.comments_count
      ? await getJson<DevtoComment[]>(`/comments?a_id=${copy.id}`)
      : [];
    return {
      state: "open",
      url: copy.url,
      reactions: copy.public_reactions_count,
      comments: copy.comments_count,
      people: recentPeople(comments),
      quote: pickQuote(comments),
    };
  } catch {
    // dev.to down or changed: the post still has its own comments.
    return null;
  }
}
