import type { Metadata } from "next";

export const SITE_URL = "https://davideimola.dev";

/**
 * The `alternates` of a page: its canonical URL and the RSS feed. Next replaces the
 * layout's `alternates` with the page's instead of merging them, so a page that wrote
 * only its canonical would lose the feed. The canonical is never set in the root
 * layout: every page without its own would claim to be the home.
 */
export function pageAlternates(
  path: string,
  types: Record<string, string> = {}
): NonNullable<Metadata["alternates"]> {
  return {
    canonical: `${SITE_URL}${path === "/" ? "" : path}`,
    types: {
      "application/rss+xml": [{ url: `${SITE_URL}/rss.xml`, title: "Davide Imola · Blog" }],
      ...types,
    },
  };
}
