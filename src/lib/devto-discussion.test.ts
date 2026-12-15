import { describe, expect, it } from "vitest";
import type { BlogPost } from "./content";
import {
  commentExcerpt,
  type DevtoComment,
  type DevtoListedArticle,
  findCopy,
  latestComments,
  pendingDiscussion,
} from "./devto-discussion";

const post = (overrides: Partial<BlogPost> = {}): BlogPost => ({
  slug: "my-post",
  title: "My Post",
  excerpt: "What it says.",
  category: "Technical",
  tags: ["Go"],
  date: "2026-12-10",
  readingTime: "5 min read",
  syndicate: true,
  content: "Body.\n",
  ...overrides,
});

const article = (canonical: string | null, id = 1): DevtoListedArticle => ({
  id,
  url: `https://dev.to/playfulprogramming/copy-${id}`,
  canonical_url: canonical,
  public_reactions_count: 13,
  comments_count: 4,
});

const comment = (id: string, createdAt: string, html = "<p>Nice.</p>"): DevtoComment => ({
  id_code: id,
  created_at: createdAt,
  body_html: html,
  user: { name: "Ada", username: "ada", profile_image_90: "https://example.com/ada.png" },
});

describe("commentExcerpt", () => {
  it("drops the markup and decodes entities", () => {
    expect(
      commentExcerpt('<p>It&#39;s <a href="https://x">solid</a> &amp; &quot;clean&quot;.</p>')
    ).toBe(`It's solid & "clean".`);
  });

  it("joins paragraphs and code into one line", () => {
    expect(commentExcerpt("<p>One.</p>\n\n<pre><code>two()</code></pre>")).toBe("One. two()");
  });

  it("cuts a long comment at a word and marks the cut", () => {
    const out = commentExcerpt(`<p>${"word ".repeat(60)}</p>`, 40);
    expect(out.endsWith("word…")).toBe(true);
    expect(out.length).toBeLessThanOrEqual(41);
  });

  it("leaves a script tag as harmless text, never as markup", () => {
    expect(commentExcerpt("<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>")).toBe(
      "<script>alert(1)</script>"
    );
  });
});

describe("findCopy", () => {
  it("matches the copy by canonical URL, however it was written", () => {
    const copies = [
      article("https://davideimola.dev/blog/other", 1),
      article("https://www.davideimola.dev/blog/my-post/", 2),
    ];
    expect(findCopy(copies, "my-post")?.id).toBe(2);
  });

  it("finds nothing for an article without a canonical", () => {
    expect(findCopy([article(null)], "my-post")).toBeUndefined();
  });
});

describe("latestComments", () => {
  it("keeps the three newest, newest first", () => {
    const out = latestComments([
      comment("a", "2026-12-01T10:00:00Z"),
      comment("b", "2026-12-04T10:00:00Z"),
      comment("c", "2026-12-02T10:00:00Z"),
      comment("d", "2026-12-03T10:00:00Z"),
    ]);
    expect(out.map((c) => c.id)).toEqual(["b", "d", "c"]);
    expect(out[0]).toMatchObject({
      url: "https://dev.to/ada/comment/b",
      excerpt: "Nice.",
      author: { name: "Ada", username: "ada" },
    });
  });
});

describe("pendingDiscussion", () => {
  it("says when the copy opens while the Action has yet to bring it over", () => {
    expect(pendingDiscussion(post(), "2026-12-11")).toEqual({
      state: "pending",
      opensOn: "2026-12-13",
    });
  });

  it("says nothing once the copy should exist", () => {
    expect(pendingDiscussion(post(), "2026-12-13")).toBeNull();
  });

  it("says nothing for a post that never goes to dev.to", () => {
    expect(pendingDiscussion(post({ syndicate: false }), "2026-12-11")).toBeNull();
    expect(pendingDiscussion(post({ date: "2026-10-01" }), "2026-10-02")).toBeNull();
  });
});
