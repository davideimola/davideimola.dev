import { describe, expect, it } from "vitest";
import hosts from "../content/hosts.json";
import talks from "../content/talks.json";
import type { Host, Talk } from "./content";
import { mapAlt, mapCities } from "./organised-map";

const event = (slug: string, location: string, organizer = true): Talk => ({
  slug,
  event: slug,
  type: "Meetup",
  date: "2024-01-01",
  location,
  tags: [],
  organizer,
});
const host = (extra: Partial<Host>): Host => ({
  slug: "h",
  name: "H",
  kind: "community",
  role: "Co-founder",
  from: 2026,
  ...extra,
});

describe("mapCities", () => {
  it("counts organised events by city, the busiest first, by area", () => {
    const cities = mapCities(
      [
        event("a", "Milan, Italy"),
        ...["b", "c", "d", "e"].map((s) => event(s, "Florence, Italy")),
        event("talk", "Bologna, Italy", false),
      ],
      []
    );
    expect(cities.map((c) => [c.name, c.count])).toEqual([
      ["Florence", 4],
      ["Milan", 1],
    ]);
    expect(cities[0].r).toBe(cities[1].r * 2);
  });

  it("marks the active community's city as home, even before its first event", () => {
    const registry = [
      host({ slug: "old", to: 2025, city: "Florence" }),
      host({ slug: "new", city: "Verona" }),
    ];
    const cities = mapCities([event("a", "Florence, Italy")], registry);
    expect(cities.filter((c) => c.home).map((c) => c.name)).toEqual(["Verona"]);
    expect(mapAlt(cities)).toContain("Florence 1. Verona, in red");
  });

  it("throws on a city the map does not know", () => {
    expect(() => mapCities([event("a", "Rome, Italy")], [])).toThrow(/Rome/);
  });

  it("places every city in the real content, with one home", () => {
    const cities = mapCities(talks as Talk[], hosts as Host[]);
    expect(cities.filter((c) => c.home)).toHaveLength(1);
  });
});
