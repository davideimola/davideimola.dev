import { existsSync } from "node:fs";
import { join } from "node:path";
import tokens from "@davideimola/brand/tokens.json";
import { describe, expect, it } from "vitest";
import { giscusThemeCss } from "./giscus-theme";

describe("giscusThemeCss", () => {
  it("takes every colour from the brand tokens of its mode", () => {
    const light = giscusThemeCss("light");
    const dark = giscusThemeCss("dark");
    expect(light).toContain(`--di-bg: ${tokens.color.light.bg};`);
    expect(light).toContain(`--di-rule: ${tokens.color.light.rule};`);
    expect(dark).toContain(`--di-bg: ${tokens.color.dark.bg};`);
    expect(dark).toContain(`--di-fg: ${tokens.color.dark.fg};`);
  });

  it("loads the brand fonts from this site, from files that exist, and nothing from elsewhere", () => {
    const css = giscusThemeCss("light");
    const files = [...css.matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]);
    expect(files).toHaveLength(5);
    for (const file of files) expect(existsSync(join(process.cwd(), "public", file))).toBe(true);
    expect(css).not.toContain("http");
  });

  it("keeps red off the controls: the accent is ink", () => {
    expect(giscusThemeCss("light")).toContain("--color-accent-fg: var(--di-fg);");
  });
});
