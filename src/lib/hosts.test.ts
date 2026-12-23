import { describe, expect, it } from "vitest";
import hosts from "../content/hosts.json";
import talks from "../content/talks.json";
import type { Host, Talk } from "./content";

// The registry and the talks are edited by hand, in two files: a typo in a
// `host` slug would silently drop an event from its Host on /sharing.
describe("hosts.json", () => {
  const registry = hosts as Host[];
  const slugs = new Set(registry.map((h) => h.slug));

  it("names a registered Host on every organised event", () => {
    const orphans = (talks as Talk[])
      .filter((t) => t.organizer && !slugs.has(t.host ?? ""))
      .map((t) => t.slug);
    expect(orphans).toEqual([]);
  });

  it("gives every community a sentence for the legend", () => {
    const silent = registry.filter((h) => h.kind === "community" && !h.lead).map((h) => h.slug);
    expect(silent).toEqual([]);
  });
});
