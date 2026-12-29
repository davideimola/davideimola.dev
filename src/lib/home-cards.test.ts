import { describe, expect, it } from "vitest";
import type { Host, Project, Talk } from "./content";
import {
  pickBuildingProject,
  pickDays,
  pickLatestPosts,
  pickNextDates,
  pickSpokenAt,
  todayKey,
} from "./home-cards";

function talk(slug: string, date: string, session?: Partial<NonNullable<Talk["session"]>>): Talk {
  return {
    slug,
    event: `Event ${slug}`,
    type: "Conference",
    date,
    location: "Verona",
    tags: [],
    ...(session ? { session: { title: `Talk ${slug}`, format: "Talk", ...session } } : {}),
  };
}

const TODAY = new Date(2026, 9, 14); // 14 Oct 2026, local time

describe("pickNextDates", () => {
  const host: Host = {
    slug: "verona-devs",
    name: "Verona Devs",
    kind: "community",
    role: "Co-founder",
    from: 2026,
    upcoming: { title: "First meetup", city: "Verona", month: "2026-11" },
  };
  const slugs = (dates: { slug: string }[]) => dates.map((d) => d.slug);

  it("lists what is ahead, soonest first, today included", () => {
    const talks = [
      talk("later", "2026-11-19", {}),
      talk("today", "2026-10-14", {}),
      talk("past", "2026-10-13", {}),
      talk("soon", "2026-11-01", {}),
    ];
    expect(slugs(pickNextDates(talks, [], TODAY).stage)).toEqual(["today", "soon", "later"]);
  });

  it("keeps the stages of others apart from his own events, and leaves out the rest", () => {
    const { stage, organised } = pickNextDates(
      [
        talk("audience", "2026-10-15"),
        { ...talk("own", "2026-10-20", {}), organizer: true },
        { ...talk("mc", "2026-11-01"), mc: true },
      ],
      [],
      TODAY
    );
    expect(stage.map((d) => [d.slug, d.role])).toEqual([["mc", "Master of Ceremonies"]]);
    expect(organised.map((d) => [d.slug, d.role])).toEqual([["own", "Talk own"]]);
  });

  it("puts a month without a day after the known days in it", () => {
    const own = (slug: string, date: string) => ({ ...talk(slug, date), organizer: true });
    const talks = [own("late", "2026-11-28"), own("dec", "2026-12-01")];
    expect(slugs(pickNextDates(talks, [host], TODAY).organised)).toEqual([
      "late",
      "organising",
      "dec",
    ]);
  });

  it("drops an announced month once it is over, or once the event has its date", () => {
    const organised = (talks: Talk[], today: Date) =>
      slugs(pickNextDates(talks, [host], today).organised);
    expect(organised([], new Date(2026, 10, 30))).toEqual(["organising"]);
    expect(organised([], new Date(2026, 11, 1))).toEqual([]);
    const dated = { ...talk("meetup", "2026-11-12"), organizer: true, host: "verona-devs" };
    expect(organised([dated], TODAY)).toEqual(["meetup"]);
  });
});

describe("pickDays", () => {
  const own = (slug: string, date: string) => ({ ...talk(slug, date), organizer: true });
  const slugs = (days: { slug: string }[]) => days.map((d) => d.slug);
  const gone = [
    talk("s1", "2026-09-26", {}),
    talk("s4", "2026-03-01", {}),
    talk("s2", "2026-08-01", {}),
    talk("s3", "2026-07-01", {}),
    own("o1", "2026-06-27"),
  ];

  it("leads with the next day and lists the latest ones before it", () => {
    const { stage, organised } = pickDays([...gone, talk("next", "2026-10-14", {})], [], TODAY);
    expect(stage).toMatchObject({ isNext: true, lead: { slug: "next" } });
    expect(slugs(stage.before)).toEqual(["s1", "s2", "s3"]);
    expect(organised).toMatchObject({ isNext: false, lead: { slug: "o1" }, before: [] });
  });

  it("gives the poster to the latest day when nothing is ahead, without listing it twice", () => {
    const { stage } = pickDays(gone, [], TODAY);
    expect(stage).toMatchObject({ isNext: false, lead: { slug: "s1" } });
    expect(slugs(stage.before)).toEqual(["s2", "s3", "s4"]);
  });

  it("titles a talk by its session, and an event he hosted by the event", () => {
    const mc = { ...talk("mc", "2026-10-01"), event: "AI Playground 2026", mc: true };
    const { stage } = pickDays([...gone, mc], [], TODAY);
    expect(stage.lead).toMatchObject({
      title: "AI Playground",
      meta: "Master of Ceremonies · Verona",
    });
    expect(stage.before[0]).toMatchObject({ title: "Talk s1", meta: "Event s1 · Verona" });
  });

  it("has no poster with no day at all", () => {
    expect(pickDays([], [], TODAY).stage).toEqual({ lead: null, isNext: false, before: [] });
  });
});

describe("pickSpokenAt", () => {
  it("names past conferences with a session once, newest first, without the year", () => {
    const talks: Talk[] = [
      { ...talk("g24", "2024-11-13", {}), event: "GoLab 2024" },
      { ...talk("g23", "2023-11-21", {}), event: "GoLab 2023" },
      { ...talk("kcd", "2024-06-20", {}), event: "KCD Italy 2024" },
      { ...talk("future", "2026-12-01", {}), event: "Future Conf 2026" },
      { ...talk("org", "2025-03-21", {}), event: "Open Source Day 2025", organizer: true },
      { ...talk("meet", "2025-01-01", {}), event: "A Meetup", type: "Meetup" },
      { ...talk("mc", "2025-02-01"), event: "Hosted Conf 2025", mc: true },
    ];
    expect(pickSpokenAt(talks, TODAY, [])).toEqual(["GoLab", "KCD Italy"]);
  });

  it("leaves out a conference a listed talk already names, older editions too", () => {
    const talks: Talk[] = [
      { ...talk("g26", "2026-10-01", {}), event: "GoLab 2026" },
      { ...talk("a26", "2026-09-01", {}), event: "A 2026" },
      { ...talk("b26", "2026-08-01", {}), event: "B 2026" },
      { ...talk("g24", "2024-11-13", {}), event: "GoLab 2024" },
      { ...talk("kcd", "2024-06-20", {}), event: "KCD Italy 2024" },
    ];
    expect(pickSpokenAt(talks, TODAY, ["g26", "a26", "b26"])).toEqual(["KCD Italy"]);
  });
});

describe("pickBuildingProject", () => {
  const base: Omit<Project, "slug" | "title" | "period"> = {
    status: "active",
    featured: true,
    tags: [],
    description: "",
  };

  it("picks the most recently started active project Davide builds", () => {
    const projects: Project[] = [
      { ...base, slug: "work", title: "Work", role: "Tech Lead", period: "2026–present" },
      { ...base, slug: "community", title: "Community", period: "2022–present" },
      { ...base, slug: "argus", title: "Argus", period: "2026–present" },
      { ...base, slug: "old", title: "Old", status: "archived", period: "2027" },
    ];
    expect(pickBuildingProject(projects)?.slug).toBe("argus");
  });

  it("prefers the active flagship", () => {
    const projects: Project[] = [
      { ...base, slug: "newer", title: "Newer", period: "2027–present" },
      { ...base, slug: "flag", title: "Flag", period: "2020–present", flagship: true },
    ];
    expect(pickBuildingProject(projects)?.slug).toBe("flag");
  });

  it("keeps file order on a tie", () => {
    const projects: Project[] = [
      { ...base, slug: "first", title: "First", period: "2024–present" },
      { ...base, slug: "second", title: "Second", period: "2024–present" },
    ];
    expect(pickBuildingProject(projects)?.slug).toBe("first");
  });

  it("falls back to a workplace when nothing else is active", () => {
    const projects: Project[] = [
      { ...base, slug: "work", title: "Work", role: "Tech Lead", period: "2022–present" },
    ];
    expect(pickBuildingProject(projects)?.slug).toBe("work");
  });

  it("returns null with no active project", () => {
    expect(
      pickBuildingProject([{ ...base, slug: "x", title: "X", status: "archived", period: "2020" }])
    ).toBeNull();
  });
});

describe("todayKey", () => {
  it("formats the local calendar day", () => {
    expect(todayKey(new Date(2026, 0, 5, 23, 30))).toBe("2026-01-05");
  });
});

describe("pickLatestPosts", () => {
  const topic = (p: string) => p[0];

  it("gives the last row to the newest post on a topic the others do not cover", () => {
    expect(pickLatestPosts(["a4", "a3", "b2", "a2", "c1", "c0"], topic, 4)).toEqual([
      "a4",
      "a3",
      "b2",
      "c1",
    ]);
  });

  it("falls back to the next newest, and never invents a row", () => {
    expect(pickLatestPosts(["a5", "a4", "a3", "a2", "a1"], topic, 4)).toEqual([
      "a5",
      "a4",
      "a3",
      "a2",
    ]);
    expect(pickLatestPosts(["a1"], topic, 4)).toEqual(["a1"]);
  });
});
