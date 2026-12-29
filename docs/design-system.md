# Design System

The visual language comes from the brand repo ([davideimola/brand](https://github.com/davideimola/brand), see [brand.md](./brand.md) and ADR-0004). This file is how the site applies it.

## Philosophy

Light, human, precise. Two inks on a paper ground, plenty of white space, a hairline as the only divider. Three graphic elements and nothing else: **the marker** (one rough red stroke per page), **the tape** (label-maker tape for sections and content types) and **the rule** (a pencil hairline, `rule`, darker than the row hairlines). No terminal dressing.

## Themes

Every page opens light, whatever the system prefers (ADR-0010). Dark is the visitor's pick, made with `ThemeToggle` and kept per browser (`src/lib/theme.ts`, applied before first paint by an inline script). Print is always light.

## Tokens

All values come from `@davideimola/brand/tailwind.css`. Use the utilities, never hex values.

| Token | Light | Dark | Utilities |
|-------|-------|------|-----------|
| `bg` | paper `#F7F5F0` | night `#13151C` | `bg-bg` |
| `fg` | ink `#1C2233` | chalk `#ECE9E2` | `text-fg`, `bg-fg`, `border-fg` |
| `fg-body` | `#2A3042` | `#D6D3CC` | `text-fg-body` (long-form text) |
| `fg-muted` | `#3B4152` | `#B4B2AC` | `text-fg-muted` (secondary) |
| `fg-subtle` | `#5B6070` | `#8E8C86` | `text-fg-subtle` (meta) |
| `border` | `#DEDCD5` | `#2C3040` | `border-border` (hairlines between rows) |
| `rule` | pencil `#94969B` | `#757475` | `border-rule`, `bg-rule` (the rule: opens a section, heads a table, closes a header) |
| `surface` | `#FFFFFF` | `#1B1E27` | `bg-surface` (cards, code) |
| `surface-inline` | `#EDEAE3` | `#262A35` | `bg-surface-inline` (inline code, pills) |
| `accent` | akane `#C91F37` | `#E0475C` | knot and marker only; `hover:text-accent` on links |
| `tape-bg` / `tape-fg` | ink / paper | chalk / night | the Tape component |

**The red rule.** Red belongs to the knot and the marker. Links may turn red on hover; code keywords may be red. No red buttons, tapes, badges, borders or backgrounds.

## Typography

| Family | Utility | Use |
|--------|---------|-----|
| Schibsted Grotesk | `font-sans` | Titles and all running text |
| IBM Plex Mono | `font-mono` | Code, dates, metadata, small labels |
| Barlow Condensed 700 | `font-label` | Tape labels only, uppercase |

Scale (as Tailwind text utilities in `globals.css`): `text-display` 80/0.98, `text-h1` 64/1.02, `text-h2` 32/1.15, `text-h3` 24/1.2, `text-lead` 22/1.5, `text-body` 19/1.7, `text-small` 15/1.5, `text-meta` 14/1.6, `text-label` 15. Display and h1 step up from a smaller size on phones (`text-[44px] sm:text-[64px] lg:text-display`).

## Components

- **Tape** (`ui/Tape.tsx`) — ink tape, flat, `tilt` 0/1/2 cycles -1deg, 1deg, -0.5deg. Alternate between neighbours; one tape per block; never stacked; never red. Use as a section heading via `as="h2"` (SectionHeader does this).
- **Marker** (`ui/Marker.tsx`) — wrap the one word that matters most. One per page. Draws once on first view, instant under reduced motion. On a card, set `[--marker-halo-color:var(--di-surface)]`.
- **Mark / Wordmark** (`ui/BrandMark.tsx`) — never typeset the name; switch cut instead of shrinking.
- **Button / ButtonLink** — `primary` (filled ink, at most one per view), `ghost` (outlined ink), `link` (underlined text, red on hover). Sizes `sm`, `md`, `lg`. Both set `data-print-hide`.
- **Card** — straight, `bg-surface` plus hairline, hover darkens the hairline. Optional `tape` on the top-left edge.
- **Photo** — a photograph of people: black and white, its colour painted back left to right on hover in the marker's timing. Fills a sized `relative` parent.
- **OrganisedMap** (`ui/OrganisedMap.tsx`): the cities where Davide organised events, on `/sharing`. Drawn inline because its counts come from `talks.json`. A circle's area carries the count, printed inside it; the one red circle is the city he organises in now. Capped at 440px wide. Chosen from four prototyped variants (branch `prototype/organised-map`, variant B). The talks get no map: their cities say little, and one map per page.
- **OrganisedEvents** (`sections/OrganisedEvents.tsx`): the map with its cities as buttons, and the list of organised events they filter.
- **ObjectShelf** (`ui/ObjectShelf.tsx`): things on ruled shelves, three to a row, drawn first and then live: hover lifts, a click turns one round, paints it red and says what it is, a drag turns it by hand. The scenes are in `src/drawings/things.ts`. One shelf per subject: work in the About header, hobbies at the end of the page.
- **DeskTour** (`sections/DeskTour.tsx`): the drawn desk on `/uses` and the hardware list it follows. As on the shelves, nothing is red at rest: the red one is the one being read, on the desk and in the list, where its name turns red with it. The list says everything, so the drawing is a shortcut for the pointer and never the only way to a text. It is sticky only where the screen is tall enough to keep the list readable.
- **BrushPhoto** (`ui/BrushPhoto.tsx`): laid over the home's portrait, gives its colour back under the pointer. That portrait only; every other photograph uses `Photo`.
- **ArgusFan** (`sections/ArgusFan.tsx`): a drawing tied to the scroll, from Argus's red eye to the open fan. One object that changes, not a new picture per sentence. The scroll stays the browser's own, it takes the room of a picture (never sticky). The home has two of these, this one and `RoomTurn`, far apart, and that is the limit.
- **RoomTurn** (`sections/RoomTurn.tsx`): the room of `/sharing` on the home, turning with the scroll from the speaker's side to the organiser's. Same rules as `ArgusFan`, through the same `useScrollStage`: nothing held or skipped, one screen at most, the still drawing under reduced motion.
- **Badge** — status pills only (Coming soon, Conference, roles). Never for section labels (tape) or tags (`#tag` in mono).
- **DisclosureRow** (`ui/DisclosureRow.tsx`): a row of a ruled list that holds more rows, full width on the same hairline, with a plus that turns into a minus. The label is a noun and the detail says how much is inside ("Earlier years", "8 more, 2023 to 2024"). It stays when open, so it also closes. Underlined text is for links that go somewhere, never for a disclosure in a list.
- **SectionHeader** — tape plus an optional mono "see all" link.
- **PageHero** — tape `label`, h1, lead. Every page uses it.
- **NavBar** — sticky, S mark plus bold wordmark, four sans links (Writing, Built, Talks & events, About), current page in ink with a 2px underline, search, theme toggle, mobile menu behind a 44px ink-framed button.
- **Footer** — ink hairline, S mark with name and place, the personal pages (Now, Uses, Skills, CV, Contact) and the profiles in mono, a quieter row of site links. No newsletter form.
- **PostCover** — a post's cover at 16:9 in a hairline frame, unfiltered; SVG covers skip the optimiser.
- **SubscribeForm** — `full` (the /newsletter hero), `inline` (joined field and button), `compact` (stacked). Its success state is a `Card` with an "Almost there" tape.
- **SubscribeCTA** — the newsletter block at the end of an issue: the home block's white card and edge tape, stacked to fit a reading column.
- **SignOff** — the same card under a post, opened by the mark and the one-line bio, so who writes is the reason to subscribe (ADR-0008).
- **PostComments** — the conversation under a post, one Comments section with no frames (ADR-0008): a facepile of the newest dev.to commenters, black and white, with the comment count linking to the copy; one of their comments set as the site's quote (large sans, ink square), always whole sentences; then "Leave yours here · needs a GitHub account" and the Giscus thread.
- **CommandPalette** — the ⌘K search: a paper block framed in ink with a "Search" tape, results grouped as the NavBar names them, the selected row on `surface` with an ink edge. Search only, no commands (ADR-0005). Matching is `searchScore` (`src/lib/search-score.ts`): every query word must start a word of the result, a title hit outweighs a description hit, and the group holding the best match comes first.
- **Success states** (contact sent, subscribe pending) are a `Card` with a tape naming the state, never a mono "stdout" bar.

## Article

`/blog/[slug]`: tape with the category, h1, lead (the excerpt), mono meta line, an ink hairline, then a 700px reading column with the ToC on the right. Under the post, in this order (ADR-0008): the share row, PostComments, SignOff, the series' next part, the related posts, the older and newer posts as one mono line, and the LLM line. Prose (in `globals.css`): body 19/1.7 in `fg-body`, sans titles, ink links with red on hover, quotes set large with a small ink square instead of a side bar, inline code on `surface-inline`, code blocks on `surface` with a 1px border and a mono title bar. At most one marker in a whole piece.

## Photography and covers

Portraits and photos of people are black and white (`Photo`) and take their colour back on hover, swept in left to right. A tape may sit on a photo's edge; the mark never sits on a photo.

Blog covers are things built as scenes (`src/drawings/covers.ts`) and drawn as monoline ink on paper with exactly one red detail, shown as they are (see CLAUDE.md, Rules).

## Usability

The brand's "Clarity" rules (docs/brand.md) applied to the web, after NN/g. Only the rules a page here already follows; the research behind them is `docs/research/sharing-page-speaker-organizer.md`.

- **Lists over cards for uniform records.** Talks and events share their fields, so they are ruled rows with the same columns in the same order. Cards are for things that differ (the home slots).
- **Show the evidence; disclose the rest.** What most visitors come for stays in view. A disclosure holds what few need (interviews and streams) or what is older, and its label says what is inside and how much.
- **Dated lists: the recent years in view, the older ones behind an "Earlier years" `DisclosureRow`.** The current year, the one before and anything ahead are always shown. Not numbered pages, which make a reader lose the present to see the past; not "the last N rows", which cuts a year in half.
- **No filters on a small collection.** Under about 100 items a reader scans faster than they filter.
- **A secondary list is denser than the primary one.** On `/sharing` the organised events back On stage up, so their rows are shorter and quieter than the talks'. A section's weight matches its role on the page.
- **One visual per section.** A real photograph or a drawing earns attention; two compete for it.

## Spacing and layout

- Container: `max-w-[1136px] mx-auto px-4 sm:px-8`
- Page top padding (under the sticky NavBar): `pt-12 md:pt-16`
- Section padding: `py-20`, separated by `border-t border-border`
- Mobile-first always: base styles for phones, then `sm:` / `md:` / `lg:`.

## Motion

- `motion/react` for scroll reveals; CSS transitions of 150ms for colour and border.
- The marker draws once (~500ms). Nothing blinks, nothing loops.
- A post's cover draws itself once in the post page, the red detail last (`DrawnCover`); the NavBar mark traces its graph on the first load of the home (`Mark draw`) and the wordmark's two knots answer it (`Wordmark echo`). Motion belongs to the brand's elements, never to the text.
- A drawing may come alive after it has drawn itself (`ObjectShelf`, `ArgusEyes`): it looks the same at rest, answers the pointer, and renders nothing while nothing moves.
- A post's cover and title travel between pages (`PostTransition`); reduced motion turns it off.
- `prefers-reduced-motion` collapses every animation and transition (`globals.css`).
- Never `transition-all`.
