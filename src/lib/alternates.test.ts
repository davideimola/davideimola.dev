import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { pageAlternates } from "./alternates";

const APP = path.join(process.cwd(), "src/app");

describe("pageAlternates", () => {
  it("gives the home the bare domain and keeps the feed", () => {
    const alternates = pageAlternates("/");
    expect(alternates.canonical).toBe("https://davideimola.dev");
    expect(alternates.types).toHaveProperty("application/rss+xml");
  });

  it("adds a page's own types to the feed", () => {
    const { canonical, types } = pageAlternates("/blog/x", { "text/markdown": "x.md" });
    expect(canonical).toBe("https://davideimola.dev/blog/x");
    expect(Object.keys(types ?? {})).toEqual(["application/rss+xml", "text/markdown"]);
  });

  it("is used by every page a search engine may index", () => {
    const missing = readdirSync(APP, { recursive: true, encoding: "utf8" })
      .filter((file) => path.basename(file) === "page.tsx")
      .filter((file) => {
        const source = readFileSync(path.join(APP, file), "utf8");
        return !source.includes("alternates: pageAlternates(") && !source.includes("index: false");
      });
    expect(missing).toEqual([]);
  });
});
