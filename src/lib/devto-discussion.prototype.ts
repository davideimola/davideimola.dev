// PROTOTYPE (branch prototype/devto-comments): throwaway, do not merge.
// Question: what should the post page look like once dev.to's reactions and
// comments are shown next to Giscus?
//
// Reads dev.to's public API at build/revalidate time, so readers never talk to
// dev.to. Matching is the same canonical-URL match the syndication Action uses.

import { canonicalKey, SYNDICATION_DELAY_DAYS, SYNDICATION_START } from "./devto";

const API = "https://dev.to/api";
const ORG = "playfulprogramming";

export interface DevtoComment {
  id: string;
  createdAt: string;
  html: string; // dev.to's own rendered HTML. A real version must sanitise it.
  author: { name: string; username: string; avatar: string };
  children: DevtoComment[];
}

export type DevtoDiscussion =
  | { state: "pending"; landsOn: string }
  | {
      state: "live";
      url: string;
      reactions: number;
      comments: number;
      thread: DevtoComment[];
    };

interface RawComment {
  id_code: string;
  created_at: string;
  body_html: string;
  user: { name: string; username: string; profile_image_90: string };
  children: RawComment[];
}

function toComment(c: RawComment): DevtoComment {
  return {
    id: c.id_code,
    createdAt: c.created_at,
    html: c.body_html,
    author: { name: c.user.name, username: c.user.username, avatar: c.user.profile_image_90 },
    children: c.children.map(toComment),
  };
}

function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate.slice(0, 10)}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export async function getDevtoDiscussion(
  slug: string,
  publishDate: string
): Promise<DevtoDiscussion | null> {
  const key = canonicalKey(`https://davideimola.dev/blog/${slug}`);
  try {
    const res = await fetch(`${API}/organizations/${ORG}/articles?per_page=100`, {
      next: { revalidate: 3600 },
    });
    const articles: {
      id: number;
      url: string;
      canonical_url: string | null;
      public_reactions_count: number;
      comments_count: number;
    }[] = await res.json();
    const copy = articles.find((a) => canonicalKey(a.canonical_url) === key);
    if (!copy && publishDate < SYNDICATION_START) return null;
    if (!copy) return { state: "pending", landsOn: addDays(publishDate, SYNDICATION_DELAY_DAYS) };

    const cRes = await fetch(`${API}/comments?a_id=${copy.id}`, { next: { revalidate: 3600 } });
    const raw: RawComment[] = await cRes.json();
    return {
      state: "live",
      url: copy.url,
      reactions: copy.public_reactions_count,
      comments: copy.comments_count,
      thread: raw.map(toComment),
    };
  } catch {
    return null;
  }
}
