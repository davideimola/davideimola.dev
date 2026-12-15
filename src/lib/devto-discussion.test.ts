import { describe, expect, it } from "vitest";
import type { BlogPost } from "./content";
import {
  commentText,
  cutAtWord,
  type DevtoComment,
  type DevtoListedArticle,
  findCopy,
  openingSentences,
  pendingDiscussion,
  pickQuote,
  recentPeople,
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

const comment = (
  id: string,
  createdAt: string,
  html = "<p>Nice.</p>",
  username = "ada"
): DevtoComment => ({
  id_code: id,
  created_at: createdAt,
  body_html: html,
  user: { name: username, username, profile_image_90: `https://example.com/${username}.png` },
});

const QUOTABLE = "<p>The gap I would close first is the DNS one. It leaks a little.</p>";

describe("commentText", () => {
  it("drops the markup and decodes entities", () => {
    expect(
      commentText('<p>It&#39;s <a href="https://x">solid</a> &amp; &quot;clean&quot;.</p>')
    ).toBe(`It's solid & "clean".`);
  });

  it("joins paragraphs and code into one line", () => {
    expect(commentText("<p>One.</p>\n\n<pre><code>two()</code></pre>")).toBe("One. two()");
  });

  it("leaves a script tag as harmless text, never as markup", () => {
    expect(commentText("<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>")).toBe(
      "<script>alert(1)</script>"
    );
  });
});

describe("cutAtWord", () => {
  it("cuts a long text at a word and marks the cut", () => {
    const out = cutAtWord("word ".repeat(60).trim(), 40);
    expect(out.endsWith("word…")).toBe(true);
    expect(out.length).toBeLessThanOrEqual(41);
  });
});

describe("openingSentences", () => {
  it("returns the first sentence when it is long enough on its own", () => {
    expect(openingSentences("The gap I would close first is the DNS one. It leaks a little.")).toBe(
      "The gap I would close first is the DNS one."
    );
  });

  it("adds sentences until the quote is long enough", () => {
    expect(openingSentences("Great post! The DNS gap is the one I would close first.")).toBe(
      "Great post! The DNS gap is the one I would close first."
    );
  });

  it("refuses a quote whose opening runs too long", () => {
    expect(openingSentences(`${"word ".repeat(60)}end.`)).toBeNull();
  });

  it("takes a short comment with no full stop whole", () => {
    expect(openingSentences("this is exactly the egress model we ended up with")).toBe(
      "this is exactly the egress model we ended up with"
    );
  });
});

describe("pickQuote", () => {
  it("quotes the newest comment that opens with a whole thought", () => {
    const quote = pickQuote([
      comment("old", "2026-12-01T10:00:00Z", QUOTABLE, "chen"),
      comment("new", "2026-12-04T10:00:00Z", `<p>${"word ".repeat(60)}</p>`, "kling"),
    ]);
    expect(quote).toMatchObject({
      url: "https://dev.to/chen/comment/old",
      text: "The gap I would close first is the DNS one.",
      author: { username: "chen" },
    });
  });

  it("never quotes the author answering", () => {
    const quote = pickQuote([
      comment("mine", "2026-12-05T10:00:00Z", QUOTABLE, "davideimola"),
      comment("theirs", "2026-12-01T10:00:00Z", QUOTABLE, "chen"),
    ]);
    expect(quote?.author.username).toBe("chen");
  });

  it("falls back to the newest, cut at a word, when nothing quotes whole", () => {
    const quote = pickQuote([comment("a", "2026-12-01T10:00:00Z", `<p>${"word ".repeat(60)}</p>`)]);
    expect(quote?.text.endsWith("…")).toBe(true);
  });

  it("quotes nothing without comments", () => {
    expect(pickQuote([])).toBeNull();
  });
});

describe("recentPeople", () => {
  it("lists the newest commenters once each, without the author", () => {
    const people = recentPeople([
      comment("a", "2026-12-01T10:00:00Z", "<p>x</p>", "ada"),
      comment("b", "2026-12-04T10:00:00Z", "<p>x</p>", "chen"),
      comment("c", "2026-12-05T10:00:00Z", "<p>x</p>", "davideimola"),
      comment("d", "2026-12-03T10:00:00Z", "<p>x</p>", "chen"),
    ]);
    expect(people.map((p) => p.username)).toEqual(["chen", "ada"]);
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
