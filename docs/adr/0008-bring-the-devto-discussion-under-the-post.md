# ADR-0008: Bring the dev.to discussion under the post, and reorder what follows a post

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

A post's Syndicated copy on dev.to (ADR-0007) collects far more reactions and comments than the post's own Giscus thread. Under the post, readers saw none of that: the page ended in seven blocks in a row (the LLM easter egg, the author bio, the share row, the newsletter card, the series or older/newer cards, the related posts, the comments), and the comments came last, after the related posts, where a reader who opens another post never gets.

Moving the comments to dev.to was considered and rejected: the copy lands three days after the post, so the post would have no comments when it is read most, the conversation would live on a platform the site does not own, and a reader would have to leave to take part.

Three layouts for the dev.to discussion (two sections, tabs, a teaser) and three orders for the tail of a post were prototyped on the `prototype/devto-comments` branch.

## Decision

1. Under a post, blocks follow what a reader wants to do next, in this order: **react** (the share row), **talk** (the comments), **keep in touch** (the sign-off), **read next** (the series' next part, the related posts, the older and newer posts), and last the LLM line.
2. The comments are one section with two places in twin frames, dev.to first and this site second: read what others say, then write your own. The dev.to place is a teaser, not a mirror: the reaction and comment counts, the three newest top-level comments as plain-text excerpts each linking to its permalink, and a link to the copy. The whole thread is never rendered here: dev.to is where that conversation happens, and copying it would put the same words on two sites. The place here is the Giscus thread, whose header says it needs a GitHub account before a reader starts typing. Giscus first was rejected: its thread is usually the emptier one, so the section would open on an empty box with the lively discussion below it.
3. The data comes from dev.to's public API (`/articles?username=davideimola` matched by canonical URL, as the daily Action matches copies, then `/comments?a_id=`), fetched on the server when the page is built and revalidated hourly. The organisation's article list is not used: it runs to megabytes, past what Next caches. Avatars go through `next/image`. A reader's browser never contacts dev.to.
4. Only plain text leaves the server-side module: comment HTML is stripped and decoded, then rendered as text, so nothing from dev.to is injected as markup.
5. Before the copy exists, the dev.to place is only a header saying when the discussion opens there. A post that never goes to dev.to, or whose copy is overdue, shows only the place here. If dev.to fails, the post renders without the dev.to place.
6. The author bio and the newsletter card become one card, the sign-off: the bio is the reason to subscribe. The older and newer posts shrink from two cards to one line under the related posts.

## Consequences

- The post page revalidates hourly, so new reactions and comments show up within the hour.
- dev.to is a new data source, named on `/privacy` and `/colophon`.
- No click data backs this order yet. Umami events on the share row, the dev.to links, the sign-off and the read-next links would show whether it works.
- If the author's dev.to articles ever pass 1000, the list needs paging.
