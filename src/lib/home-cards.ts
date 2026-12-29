// What the home blocks pick from the content: the project BUILDING leads with,
// the dates ahead, the talks given and the conferences they were given at. Pure on purpose: the
// page gathers the inputs, these functions only choose, so the rules are
// unit-tested rather than eyeballed on the live site.
//
// Types only from content.ts: it reads the filesystem, and importing a value
// from it would drag node:fs into any client reader.
import type { Host, Project, Talk } from "./content";

/** The local calendar day as YYYY-MM-DD, the shape talk dates are written in. */
export function todayKey(today: Date): string {
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Davide is on its stage: he gives a session there, or he is the MC of an event
 * someone else organises. MC of his own events is part of organising them.
 */
export function isOnStage(talk: Talk): boolean {
  return !!talk.session || (!!talk.mc && !talk.organizer);
}

export interface NextDate {
  slug: string;
  /** YYYY-MM-DD, or YYYY-MM while only the month is public. */
  date: string;
  /** What it is: the event, or the community and its event. */
  title: string;
  /** What Davide does there; empty when organising it says it all. */
  role: string;
  city: string;
}

const place = (location: string) => location.split(",")[0].trim();
const withoutYear = (event: string) => event.replace(/\s+\d{4}$/, "");

/**
 * What is ahead, soonest first and today included, in two lists because the
 * home tells them apart: the stages of others, and the events he organises (his
 * own talk there included). A Host's announced month joins the second until it
 * is over or its event has a date of its own, and goes after the known days
 * inside it.
 */
export function pickNextDates(
  talks: Talk[],
  hosts: Host[],
  today: Date
): { stage: NextDate[]; organised: NextDate[] } {
  const key = todayKey(today);
  const ahead = talks.filter((t) => t.date.slice(0, 10) >= key);
  const toDate = (t: Talk): NextDate => ({
    slug: t.slug,
    date: t.date.slice(0, 10),
    title: withoutYear(t.event),
    role: t.session?.title ?? (t.mc ? "Master of Ceremonies" : ""),
    city: place(t.location),
  });
  const own = ahead.filter((t) => t.organizer);
  const announced = hosts.flatMap(({ slug, name, upcoming }) =>
    upcoming?.month && upcoming.month >= key.slice(0, 7) && !own.some((t) => t.host === slug)
      ? [
          {
            slug: "organising",
            date: upcoming.month,
            title: `${name}, ${upcoming.title.toLowerCase()}`,
            role: "",
            city: upcoming.city,
          },
        ]
      : []
  );
  const order = (d: NextDate) => (d.date.length === 7 ? `${d.date}-99` : d.date);
  const sorted = (dates: NextDate[]) => dates.sort((a, b) => order(a).localeCompare(order(b)));
  return {
    stage: sorted(ahead.filter((t) => isOnStage(t) && !t.organizer).map(toDate)),
    organised: sorted([...own.map(toDate), ...announced]),
  };
}

/** A day on one side of TALKS & EVENTS. */
export interface Day {
  slug: string;
  /** YYYY-MM-DD, or YYYY-MM while only the month is public. */
  date: string;
  title: string;
  meta: string;
}

export interface DaySide {
  /** The day in the poster: the next one or, with nothing ahead, the latest. */
  lead: Day | null;
  isNext: boolean;
  /** The days before it, newest first. */
  before: Day[];
}

/**
 * The two sides of TALKS & EVENTS by their days: on a stage, and the events he
 * organises. A side never loses its poster: with nothing ahead the latest day
 * takes it, and the list goes on from the one before.
 */
export function pickDays(
  talks: Talk[],
  hosts: Host[],
  today: Date,
  limit = 3
): { stage: DaySide; organised: DaySide } {
  const key = todayKey(today);
  const next = pickNextDates(talks, hosts, today);
  const past = talks
    .filter((t) => t.date.slice(0, 10) < key)
    .sort((a, b) => b.date.localeCompare(a.date));
  const line = (...parts: string[]) => parts.filter(Boolean).join(" · ");

  const side = (ahead: NextDate | undefined, gone: Day[]): DaySide => {
    const lead = ahead
      ? {
          slug: ahead.slug,
          date: ahead.date,
          title: ahead.title,
          meta: line(ahead.role, ahead.city),
        }
      : (gone[0] ?? null);
    const from = ahead ? 0 : 1;
    return { lead, isNext: !!ahead, before: gone.slice(from, from + limit) };
  };

  return {
    stage: side(
      next.stage[0],
      past.filter(isOnStage).map((t) => ({
        slug: t.slug,
        date: t.date.slice(0, 10),
        title: t.session?.title ?? withoutYear(t.event),
        meta: line(t.session ? withoutYear(t.event) : "Master of Ceremonies", place(t.location)),
      }))
    ),
    organised: side(
      next.organised[0],
      past
        .filter((t) => t.organizer)
        .map((t) => ({
          slug: t.slug,
          date: t.date.slice(0, 10),
          title: withoutYear(t.event),
          meta: line(t.type, place(t.location)),
        }))
    ),
  };
}

/**
 * The conferences that had Davide on stage with a session, newest first, each
 * named once and without its year. Left out: his own events, and the ones a talk
 * in `listed` (slugs) already names, older editions too.
 */
export function pickSpokenAt(talks: Talk[], today: Date, listed: string[], limit = 3): string[] {
  const key = todayKey(today);
  const named = new Set(
    talks.filter((t) => listed.includes(t.slug)).map((t) => withoutYear(t.event))
  );
  const names = talks
    .filter((t) => t.type === "Conference" && t.session && !t.organizer)
    .filter((t) => t.date.slice(0, 10) < key)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((t) => withoutYear(t.event));
  return [...new Set(names)].filter((name) => !named.has(name)).slice(0, limit);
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
