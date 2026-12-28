// What the home blocks pick from the content: the project BUILDING leads with,
// the talks IN PUBLIC lists, the conferences it names. Pure on purpose: the
// page gathers the inputs, these functions only choose, so the rules are
// unit-tested rather than eyeballed on the live site.
//
// Types only from content.ts: it reads the filesystem, and importing a value
// from it would drag node:fs into any client reader.
import type { Project, Talk } from "./content";

/** The local calendar day as YYYY-MM-DD, the shape talk dates are written in. */
export function todayKey(today: Date): string {
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export interface StageRow {
  talk: Talk;
  /** Still to come (today included), as opposed to already given. */
  upcoming: boolean;
}

/**
 * The talks the IN PUBLIC block lists, always `limit` rows when the archive
 * has them, so the block keeps one height whatever the calendar says: the next
 * talks Davide gives first (a session, today included), soonest first; then,
 * to fill the rows, the most recent he gave, newest first. Events where he
 * is not on stage (see isOnStage) are never listed.
 */
/**
 * Davide is on its stage: he gives a session there, or he is the MC of an event
 * someone else organises. MC of his own events is part of organising them.
 */
export function isOnStage(talk: Talk): boolean {
  return !!talk.session || (!!talk.mc && !talk.organizer);
}

export function pickStageTalks(talks: Talk[], today: Date, limit = 2): StageRow[] {
  const key = todayKey(today);
  const given = talks.filter(isOnStage);
  const next = given
    .filter((t) => t.date.slice(0, 10) >= key)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, limit)
    .map((talk) => ({ talk, upcoming: true }));
  const recent = given
    .filter((t) => t.date.slice(0, 10) < key)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit - next.length)
    .map((talk) => ({ talk, upcoming: false }));
  return [...next, ...recent];
}

function startYear(period: string): number {
  const match = period.match(/\d{4}/);
  return match ? Number(match[0]) : 0;
}

/**
 * The BUILDING block: the active flagship project if there is one, otherwise the
 * active project Davide most recently started building.
 * A project with a `role` is a workplace rather than something he builds, so it
 * only stands in when nothing else is active. Ties keep the content file's order.
 */
export function pickBuildingProject(projects: Project[]): Project | null {
  const active = projects.filter((p) => p.status === "active");
  const flagship = active.find((p) => p.flagship);
  if (flagship) return flagship;
  const pool = active.some((p) => !p.role) ? active.filter((p) => !p.role) : active;
  let best: Project | null = null;
  for (const project of pool) {
    if (!best || startYear(project.period) > startYear(best.period)) best = project;
  }
  return best;
}

/**
 * The posts WRITING lists: the newest, except the last row, which goes to the
 * newest post on a topic the others do not cover, so the block shows the range.
 */
export function pickLatestPosts<P>(posts: P[], topicOf: (post: P) => string, limit = 4): P[] {
  const latest = posts.slice(0, limit - 1);
  const older = posts.slice(limit - 1);
  const seen = new Set(latest.map(topicOf));
  const last = older.find((p) => !seen.has(topicOf(p))) ?? older[0];
  return last ? [...latest, last] : latest;
}
