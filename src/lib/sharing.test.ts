import { describe, expect, it } from "vitest";
import type { Host, Talk } from "./content";
import {
  city,
  describeKind,
  eventName,
  hostedBy,
  hostLifecycle,
  hostSeries,
  legendHosts,
  listJoin,
  organisedByKind,
  organisedByYear,
  sessionDetail,
  sessionsByYear,
  sharingStats,
  splitRecentYears,
  stageTitle,
} from "./sharing";

const t = (slug: string, date: string, extra: Partial<Talk> = {}): Talk => ({
  slug,
  event: `Event ${slug}`,
  type: "Conference",
  date,
  location: "Florence, Italy",
  tags: [],
  ...extra,
});
const session = { title: "S", format: "Talk" as const };

describe("sharingStats", () => {
  it("counts stage sessions, organised events, interviews and the first year", () => {
    const talks = [
      t("a", "2024-01-01", { session }),
      t("b", "2023-01-01", {
        session: { title: "I", format: "Interview" },
        type: "Podcast/Stream",
      }),
      t("c", "2025-01-01", { organizer: true }),
      t("d", "2026-01-01", { session: { ...session, format: "Workshop" }, organizer: true }),
    ];
    expect(sharingStats(talks)).toEqual({ onStage: 2, organised: 2, interviews: 1, since: 2023 });
  });
});

describe("sessionsByYear", () => {
  it("groups stage sessions newest first", () => {
    const talks = [
      t("old", "2023-03-01", { session }),
      t("new", "2024-11-01", { session }),
      t("mid", "2024-06-01", { session }),
      t("audience", "2024-07-01"),
    ];
    expect(sessionsByYear(talks).map((g) => [g.year, g.talks.map((x) => x.slug)])).toEqual([
      ["2024", ["new", "mid"]],
      ["2023", ["old"]],
    ]);
  });
});

describe("formatting helpers", () => {
  it("strips the year, names the city, details the session", () => {
    expect(eventName("GoLab 2024")).toBe("GoLab");
    expect(city("Bologna, Italy")).toBe("Bologna");
    expect(city("Remote")).toBe("remote");
    expect(sessionDetail(t("x", "2024-01-01", { session: { ...session, coSpeaker: "Ada" } }))).toBe(
      "Talk, with Ada"
    );
  });
});

describe("organisedByYear", () => {
  it("groups only the organised events, newest first, by year", () => {
    const talks = [
      t("osd23", "2023-03-28", { event: "Open Source Day 2023", organizer: true }),
      t("given", "2024-05-01"),
      t("osd24", "2024-03-07", { event: "Open Source Day 2024", organizer: true }),
      t("m1", "2024-11-01", { organizer: true }),
      t("m2", "2023-01-01", { organizer: true }),
    ];
    expect(organisedByYear(talks).map((g) => [g.year, g.talks.map((x) => x.slug)])).toEqual([
      ["2024", ["m1", "osd24"]],
      ["2023", ["osd23", "m2"]],
    ]);
  });
});

describe("organisedByKind", () => {
  it("folds the organised events by kind, the conference first", () => {
    const talks = [
      t("osd23", "2023-03-28", { type: "Conference", organizer: true }),
      t("osd24", "2024-03-07", { type: "Conference", organizer: true }),
      t("m1", "2024-11-01", { type: "Meetup", organizer: true, location: "Milan, Italy" }),
      t("m2", "2023-06-01", { type: "Meetup", organizer: true }),
      t("m3", "2023-01-01", { type: "Meetup", organizer: true, location: "Milan, Italy" }),
      t("given", "2025-01-01", { type: "Meetup" }),
    ];
    expect(organisedByKind(talks)).toMatchObject([
      { kind: "Conference", count: 2, years: ["2023", "2024"], cities: ["Florence"] },
      { kind: "Meetup", count: 3, years: ["2023", "2024"], cities: ["Milan", "Florence"] },
    ]);
    expect(organisedByKind(talks)[1].latest.slug).toBe("m1");
  });
});

describe("describeKind", () => {
  const talks = [
    t("osd23", "2023-03-28", { event: "Open Source Day 2023", organizer: true }),
    t("osd24", "2024-03-07", { event: "Open Source Day 2024", organizer: true }),
    t("m1", "2024-11-01", { event: "Go night", type: "Meetup", organizer: true }),
    t("m2", "2023-06-01", { type: "Meetup", organizer: true, location: "Milan, Italy" }),
    t("h", "2026-06-27", {
      event: "Hack",
      type: "Hackathon",
      organizer: true,
      location: "Turin, Italy",
    }),
  ];
  const [osd, meetups, hack] = organisedByKind(talks).map(describeKind);

  it("names a series after itself and counts editions", () => {
    expect(osd).toEqual({
      title: "Open Source Day",
      line: "2 editions, 2023 to 2024, in Florence.",
    });
  });

  it("counts a recurring kind since its first year", () => {
    expect(meetups).toEqual({
      title: "Meetups",
      line: "2 since 2023, in Florence and Milan. The latest: Go night.",
    });
  });

  it("names a one-off after its event", () => {
    expect(hack).toEqual({ title: "Hack", line: "Turin, 2026." });
    expect(listJoin(["Florence", "Milan", "Verona"])).toBe("Florence, Milan and Verona");
  });
});

describe("hostedBy", () => {
  it("keeps the events organised for one host only", () => {
    const talks = [
      {
        slug: "osday",
        event: "Open Source Day 2026",
        type: "Conference",
        date: "2026-04-25",
        location: "Florence",
        tags: [],
        organizer: true,
        host: "schrodinger-hat",
      },
      {
        slug: "hack",
        event: "AI for Security Hackathon",
        type: "Hackathon",
        date: "2026-06-27",
        location: "Turin",
        tags: [],
        organizer: true,
        host: "redcarbon",
      },
      {
        slug: "talk",
        event: "GoLab 2026",
        type: "Conference",
        date: "2026-11-01",
        location: "Bologna",
        tags: [],
        host: "schrodinger-hat",
      },
    ] as Talk[];
    expect(hostedBy(talks, "schrodinger-hat").map((t) => t.slug)).toEqual(["osday"]);
  });
});

describe("MC of someone else's event", () => {
  const mc = t("mc", "2027-02-05", { mc: true, event: "AI Playground 2027" });
  const ownMc = t("own", "2024-03-07", { mc: true, organizer: true });

  it("is on stage, but not a talk and not organised", () => {
    const talks = [mc, ownMc, t("a", "2024-01-01", { session })];
    expect(sessionsByYear(talks).map((g) => g.talks.map((x) => x.slug))).toEqual([["mc"], ["a"]]);
    expect(sharingStats(talks)).toMatchObject({ onStage: 1, organised: 1 });
  });

  it("is named by the role", () => {
    expect(stageTitle(mc)).toBe("Master of ceremonies");
    expect(sessionDetail(mc)).toBe("MC");
    expect(stageTitle(t("s", "2024-01-01", { session }))).toBe("S");
  });
});

const host = (slug: string, extra: Partial<Host> = {}): Host => ({
  slug,
  name: `Host ${slug}`,
  kind: "community",
  role: "Co-founder",
  from: 2022,
  lead: "",
  ...extra,
});

describe("hostLifecycle", () => {
  it("says an open period as since", () => {
    expect(hostLifecycle(host("a", { from: 2026 }))).toBe("Co-founder · since 2026");
  });
  it("says a closed community's period and that it closed", () => {
    expect(hostLifecycle(host("a", { to: 2026 }))).toBe("Co-founder · 2022 to 2026 · closed");
  });
  it("gives an employer only the role and the years, it did not close", () => {
    expect(hostLifecycle(host("a", { kind: "employer", role: "Organiser", from: 2026 }))).toBe(
      "Organiser · 2026"
    );
    expect(
      hostLifecycle(host("a", { kind: "employer", role: "Organiser", from: 2025, to: 2026 }))
    ).toBe("Organiser · 2025 to 2026");
  });
});

describe("legendHosts", () => {
  it("keeps the communities, the active ones first, then the most recently closed", () => {
    const hosts = [
      host("old", { from: 2018, to: 2020 }),
      host("work", { kind: "employer" }),
      host("closed", { from: 2022, to: 2026 }),
      host("now", { from: 2026 }),
    ];
    expect(legendHosts(hosts).map((h) => h.slug)).toEqual(["now", "closed", "old"]);
  });
});

describe("hostSeries", () => {
  it("counts a Host's conference editions, their span and city", () => {
    const talks = [
      t("osd25", "2025-03-21", { event: "Open Source Day 2025", organizer: true, host: "sh" }),
      t("osd23", "2023-03-28", { event: "Open Source Day 2023", organizer: true, host: "sh" }),
      t("meet", "2024-01-01", { type: "Meetup", organizer: true, host: "sh" }),
      t("other", "2024-05-01", { event: "Other 2024", organizer: true, host: "x" }),
    ];
    expect(hostSeries(talks, "sh")).toEqual({
      name: "Open Source Day",
      editions: 2,
      first: "2023",
      last: "2025",
      city: "Florence",
    });
  });
  it("is null for a Host without a conference", () => {
    expect(
      hostSeries([t("m", "2024-01-01", { type: "Meetup", host: "sh", organizer: true })], "sh")
    ).toBeNull();
  });
});

describe("splitRecentYears", () => {
  const groups = ["2027", "2026", "2025", "2024", "2022"].map((year) => ({
    year,
    talks: [t(year, `${year}-02-01`)],
  }));
  it("keeps the current year, the year before and anything ahead in view", () => {
    const { recent, earlier } = splitRecentYears(groups, new Date("2026-12-23"));
    expect(recent.map((g) => g.year)).toEqual(["2027", "2026", "2025"]);
    expect(earlier.map((g) => g.year)).toEqual(["2024", "2022"]);
  });
  it("moves the window with the calendar", () => {
    const { recent } = splitRecentYears(groups, new Date("2027-01-10"));
    expect(recent.map((g) => g.year)).toEqual(["2027", "2026"]);
  });
});
