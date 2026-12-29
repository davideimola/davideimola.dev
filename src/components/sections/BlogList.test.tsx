import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { topicCounts } from "../../lib/blog-index";
import type { BlogPost } from "../../lib/content";
import { BlogList } from "./BlogList";

// While a page is prerendered there is no query string, and useSearchParams
// bails out to the nearest Suspense fallback.
vi.mock("next/navigation", () => ({
  useSearchParams: () => {
    throw new Error("BAILOUT_TO_CLIENT_SIDE_RENDERING");
  },
}));

const post = (slug: string, date: string): BlogPost => ({
  slug,
  title: `Title of ${slug}`,
  excerpt: "",
  category: "Technical",
  tags: ["Go"],
  date,
  readingTime: "1 min read",
  content: "",
});

describe("BlogList", () => {
  it("puts every post in the prerendered HTML", () => {
    const posts = [post("c", "2026-03-01"), post("b", "2025-03-01"), post("a", "2020-03-01")];
    const html = renderToString(
      <BlogList posts={posts} topics={topicCounts(posts)} startHere={[]} />
    );
    for (const { slug } of posts) expect(html).toContain(`href="/blog/${slug}"`);
  });
});
