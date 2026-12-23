# The /sharing page: showing talks and organised events under the organisation they belong to

**Research date: 2026-12-23.** Every reference site and every NN/g article below was fetched on this date. Sites change: re-check an example before copying it months from now. Quotes were read through a fetch tool that summarises pages, so treat a quote as accurate in substance and check the exact wording on the live page before quoting it in public.

Scope: the `/sharing` page (`src/app/(site)/sharing/page.tsx`) and its data shaping (`src/lib/sharing.ts`, fed by `src/content/talks.json`). The question is how the **Organising** section should show which organisation ("flag") each event was organised under, show each organisation's lifecycle (active, closed, succeeded by), and be ready for a successor organisation that is not public yet.

## TL;DR / Recommendation

- **Group organised events by organisation, not by kind.** Each organisation gets one heading, one plain-language lifecycle line ("2022 to 2026, closed", "Since 2026"), and its events listed under it. This is what the grouping and status guidance points to (sections 2.2 and 2.8), and none of the reference sites does it cleanly, which is the gap Davide can fill.
- **Put the lifecycle on the organisation, once, not on every event.** NN/g says indicators belong next to the thing they describe and add noise when overused ([Indicators](https://www.nngroup.com/articles/indicators-validations-notifications/)).
- **Active organisation first, closed ones after.** Newest-first is the expected order for dated items ([Press releases](https://www.nngroup.com/articles/online-press-releases-and-news/)), and the latest state should be the most prominent ([Status trackers](https://www.nngroup.com/articles/status-tracker-progress-update/)).
- **Do not hide the events behind a disclosure, and do not add filters.** About 15 events is a small set: show them ([Filters vs. facets](https://www.nngroup.com/articles/filters-vs-facets/), [View all](https://www.nngroup.com/articles/item-list-view-all/), [Accordions](https://www.nngroup.com/articles/accordions-on-desktop/)).
- **Keep one page.** Talks, organising and the speaker kit answer the same visitor (an organiser deciding whether to invite Davide). Model organisations as data (a small registry with `status`, `from`, `to`, `successor`) so a successor organisation is one new entry, not a redesign.

## 1. What is there today

From `src/app/(site)/sharing/page.tsx` and `src/lib/sharing.ts`:

- **Header:** four stats (talks on stage, events organised, interviews and streams, since).
- **On stage:** a ruled index by year (When / Session / Where / Material), newest first. Interviews sit behind a `<details>` disclosure.
- **Organising:** a Schrodinger Hat intro (prose plus a photo of Open Source Day), then `organisedByKind()` folds events into cards by kind (Conference, Meetups, Hackathon), then "All N events, by year" behind a `<details>` disclosure with columns When / Event / Kind / Where.
- **Speaker kit:** short and long bio with copy buttons, headshot, logo downloads, "Invite me to speak".

Data today (`talks.json`): 15 organised entries. 14 have `host: "schrodinger-hat"` (4 conferences, 10 meetups) and 1 has `host: "redcarbon"` (the AI for Security Hackathon, 2026). `hostedBy()` already exists in `sharing.ts` but the page does not use it.

The problems against the brief:

- The kind cards ("Conference", "Meetups", "Hackathon") hide the organisation. The RedCarbon hackathon reads as if it were a Schrodinger Hat event, because the only organisation named in the section is Schrodinger Hat.
- The organisation's lifecycle is only in prose ("It closed at the end of 2026"). There is no structured place for "closed", "succeeded by" or a new active organisation.
- Open Source Day is a series inside Schrodinger Hat, but the page has no level for "series inside an organisation".
- The full event list is behind a disclosure, so the record that proves the organising work is one click away.

## 2. NN/g guidance, as rules for this page

### 2.1 Scanning

- **Rule: headings carry the page; front-load them.** Users scan headings first (layer-cake) and pick out specific words (spotted). Organisation names and years must be the words that stand out.
  - "The layer-cake scanning pattern consists of fixations placed mostly on the page's headings and subheadings." ([Text scanning patterns](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/))
  - "Start headings and subheadings with the words carrying most information" ([F-shaped pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/))
- **Rule: no walls of text.** The Schrodinger Hat paragraph is the longest block in the section; the facts in it (years, 100+ speakers, five editions, closed) should become structured lines.
  - "People rarely read Web pages word by word; instead, they scan the page." ([How users read on the web](https://www.nngroup.com/articles/how-users-read-on-the-web/))
- **Rule: a heading covers all of its section and only its section.** A heading like "Organising" over events from two organisations, one closed, must not imply a single active organisation.
  - "Descriptive of all topics in the section, and only topics in the section." ([Layer-cake pattern](https://www.nngroup.com/articles/layer-cake-pattern-scanning/))

### 2.2 Grouping and hierarchy

- **Rule: group events under their organisation with whitespace; tight inside, wide between.**
  - "Using varying amounts of whitespace to either unite or separate elements is key to communicating meaningful groupings." ([Proximity](https://www.nngroup.com/articles/gestalt-proximity/))
  - "grouping together unrelated elements may camouflage them from users." (same)
- **Rule: try whitespace before boxes.** A container per organisation is allowed, but only if spacing alone does not read as a group.
  - "Can I communicate this grouping by simply adding or removing whitespace?" ([Common region](https://www.nngroup.com/articles/common-region/))
- **Rule: at most three levels.** Section ("Organising"), organisation, event row. A series (Open Source Day) is a line inside its organisation, not a fourth heading level.
  - "Use no more than 3 contrast variations for complex designs." ([Visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/))

### 2.3 Lists, cards, tables

- **Rule: uniform, ordered records go in a list or table, not cards.** Events are uniform and ordered by date.
  - "Cards work best for collections of heterogeneous items." and, for homogeneous ones, "consider using a standard vertical list of items." ([Cards](https://www.nngroup.com/articles/cards-component/))
- **Rule: keep the ruled rows and the same fields in the same order on every row.** This matches the existing On stage table.
  - "Borders, zebra striping, and hover-triggered highlighting of a record can all help." ([Data tables](https://www.nngroup.com/articles/data-tables/))

### 2.4 Chronology and dates

- **Rule: newest first, every item dated, month written out.** The site already uses `formatDayMonth` ("14 Oct"), which avoids the 9/1 ambiguity for an Italian and international audience.
  - "Organize the list of press releases so that the most recent one is first in the list." and "Write out the month to avoid confusion" ([Press releases](https://www.nngroup.com/articles/online-press-releases-and-news/))
- **Rule: keep the past, dated.** A closed organisation's events stay on the page; people look up old items.
  - "Journalists said they sometimes looked for press releases from past years." (same)
- **Rule: the current state leads, in plain words.** NN/g has no timeline article; the status-tracker guidelines are the nearest. Applied here: the active organisation is first, and its status reads "Since 2026", not a code.
  - "Present the latest update prominently, so users can find it first." and "Each update should be written in plain language and should be free from jargon." ([Status trackers](https://www.nngroup.com/articles/status-tracker-progress-update/))

### 2.5 Filters on a small collection

- **Rule: no filters or facets for ~15 events.** Facets are for large sets; a simple, static list is faster to read. NN/g has no article that says "never filter small sets", so this rule is an inference from the two articles below.
  - Faceted navigation is most valuable "especially for extremely large content sets." and "A simple filter can often be easier to understand and faster to use." ([Filters vs. facets](https://www.nngroup.com/articles/filters-vs-facets/))
  - Filters help "narrow down the larger set of possibilities to 5 or fewer" ([Comparison tables](https://www.nngroup.com/articles/comparison-tables/))
- **Rule: show all on one page.** 33 talk entries are far below the ceiling NN/g gives.
  - "Typically, this upper limit should be around 100 items." ([View all](https://www.nngroup.com/articles/item-list-view-all/))

### 2.6 Progressive disclosure

- **Rule: disclose only what few visitors need.** Interviews behind a disclosure: fine. The organised-events list behind one: not fine, it is the evidence for the section's claim.
  - "You have to disclose everything that users frequently need up front" ([Progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/))
  - Avoid accordions "When your audience requires the majority or all the content on the page to find answers to their questions" ([Accordions on desktop](https://www.nngroup.com/articles/accordions-on-desktop/))
- **Rule: if something is disclosed, the label says what is inside.** "14 interviews and streams" already does this.
  - "Ensure that the heading accurately reflects the content within the panel." (same)

### 2.7 Information scent and labels

- **Rule: labels say what they are.** Organisation names as headings, statuses as words, links named "Slides", "Recording", "Website".
  - The label should be "a succinct yet accurate description of what the page is about." ([Information scent](https://www.nngroup.com/articles/information-scent/))
  - "Useful headings are specific." and "Minimize hype and idioms (expressions)." ([Headings are pick-up lines](https://www.nngroup.com/articles/headings-pickup-lines/))

### 2.8 Status labels

- **Rule: one lifecycle label per organisation, right next to its name, not per event and not in a legend.**
  - Indicators "should be shown in close proximity to that element." and "Indicators can introduce noise and clutter to your overall interface" ([Indicators](https://www.nngroup.com/articles/indicators-validations-notifications/))

### 2.9 Credibility, about and portfolio pages

- **Rule: be transparent about history, including what closed.** Saying "closed in 2026" plainly reads as more trustworthy than dropping the organisation.
  - "Users expect About Us sections to be clear, authentic, and transparent." ([About Us](https://www.nngroup.com/articles/about-us-information-on-websites/))
- **Rule: a complete, dated record is an asset; link out.** Link each organisation and event to its site (or an archive link once the site is gone).
  - "Thorough information related to the business exudes expertise and authority." and "Today, businesses and their websites cannot live in a vacuum." ([Trustworthy design](https://www.nngroup.com/articles/trustworthy-design/))
- **Rule: curate and keep current.** The page is a portfolio that changes when an organisation closes or starts.
  - "Your portfolio will always be a work in progress" ([UX portfolios](https://www.nngroup.com/articles/ux-design-portfolios/))
- **Rule: a real photo earns attention.** The Open Source Day audience photo and the headshot stay.
  - "the user spent 10% more time viewing the portrait photos than reading the biographies." ([Photos as content](https://www.nngroup.com/articles/photos-as-web-content/))

## 3. Reference sites

None of the sites below shows an organisation that was renamed or handed to a successor in a structured way. Four show one that ended or that the person left (Santala, Lewis, Cosma, Corti). The pattern Davide needs is therefore partly new.

### 3.1 Speakers who also organise

| Site | Talks vs organising | How the organisation is shown | Past or closed organisations | Borrow / avoid |
|---|---|---|---|---|
| [Gaurav Makhecha](https://www.gauravmakhecha.com/talks/) | One page: year and type filters, talks by year, then a **Community** section, podcasts, speaker kit | Role line per talk ("Speaker + organiser ... Organised by Rajkot.tech / Laravel Rajkot"); community cards with a count ("19 meetups since Oct 2018", "Founder-host") | "since" only, no end state | Borrow the per-community count line. Avoid "since" with nowhere to put an end |
| [Stefan Cosma](https://stefancosma.xyz/speaking/) | One page "Speaking & Community": recent, historical, then "Community Leadership & Hosting" | Organisation first, role in bold, one sentence ("Sibiu Web Meetup: As the Main Organizer since 2018") | Past tense with a closed range ("from 2020 to 2024"), present tense for current roles | Borrow present vs past tense plus ranges. Avoid dates only in prose |
| [Chris Ayers](https://chris-ayers.com/speaking/) | Upcoming list, then one table per year (Event / Date / Talks) | Organiser roles as rows in the talk tables ("DevOps Days Tampa Bay 2024 ... Lead Organizer") | Status in the event name: "(postponed)", "(canceled)" | Borrow inline status words. Avoid mixing organiser rows into talk tables with nothing to tell them apart |
| [Juha-Matti Santala](https://hamatti.org/work) ([talks](https://hamatti.org/speaking)) | /work has "Community builder" and "Public speaker" sections; /speaking has tables by category | One card per community, titled with its name and linked | Explicit range and legacy: "From 2018 to 2022 I ran a casual lunch gathering group", which inspired groups in Tampere and Turku | Borrow "what it led to", the closest example of a succession. Avoid a "Past talks" heading over future dates |
| [Kevin Lewis](https://lws.io/) | Homepage lists: "Published" (talks) and "Created" (programmes and events) | Each programme linked to its site | "was previously the Director" of You Got This; no successor named | Borrow verb-led groups ("Created", "Ran"). Avoid talks with no date or event |
| [Jennifer Wadella](https://jenniferwadella.com/speaking) ([home](https://jenniferwadella.com/)) | /speaking: current talks, event cards for appearances, archive. Organising only in the homepage bio | Kansas City Women in Technology and its programmes as links inside bio prose | None | Borrow "current talks vs archive". Avoid burying the organiser record in a bio |
| [Nicola Corti](https://ncorti.com/talks) ([about](https://ncorti.com/about)) | /talks by year with anchors; communities on /about | Role labels on entries: "Kotlin DevRoom Organizer", "Conference Organizer", "Call-for-paper Committee" | Tense only ("I had the opportunity to build and support"), no years | Borrow role labels beyond "speaker". Avoid past tense without years |
| [Andrzej Mazur](https://end3r.com/speaking/) | One page, a section per role: Talks, Panel, Podcast guest, Workshop lead, Booth staff, Event organizing | Organising is one sentence pointing to the Gamedev.js site ("more than 40 events total") | None | Borrow the typed sections per role. Avoid sending the organiser record to another site |

### 3.2 Speaker-only pages, for comparison

| Site | What stands out | Borrow / avoid |
|---|---|---|
| [Zach Leatherman](https://www.zachleat.com/web/speaking/) | Stats line ("24 conferences, 20 meetups, ..."), type filters over 116 entries, per-year headings with a small monthly bar chart, type label per entry. NEJS CONF, which he ran, appears only as a talk topic | Borrow the stats line. Avoid letting an event you ran appear only as a talk |
| [Luciano Mammino](https://loige.co/speaking) | "Since 2016, I have delivered 169 talks in 17 different countries.", upcoming block with an empty state, cards by year, emoji marking Italian-language talks | Borrow the language marker (Davide speaks in Italian and English) and a friendly empty state |
| [Remy Sharp](https://remysharp.com/talks) | Year navigation with counts, many resource types per talk (video, slides, write-up, transcript), old event links pointing to archived snapshots | Borrow archive links: the Schrodinger Hat and Open Source Day sites may go offline after the closure |
| [Jeremy Keith](https://adactio.com/about/speaking/) ([about](https://adactio.com/about/)) | "Cancelled:" prefix on events; organising lives on /about as "Affiliations" with short role suffixes ("Homebrew Website Club ... Organiser") | Borrow the short role suffix |

### 3.3 Patterns across the set

- **Stats in the header** (Leatherman, Mammino, Wadella, Makhecha): Davide already has this. Keep "events organised", and consider "organisations: 2" only if it reads naturally.
- **Role labels** (Makhecha, Corti, Keith, Ayers): show *what* Davide did for an event (co-founder, organiser, MC), not only that he was there.
- **Status as a plain word next to the thing** (Ayers, Keith): matches the NN/g indicator rule in 2.8.
- **Ranges and legacy** (Cosma, Santala): "2022 to 2026" plus what came after is the clearest lifecycle anyone shows.
- **Filters** (Makhecha, Wadella, Leatherman) only pay off at 100+ entries; Davide has 33 talks and 15 events.

## 4. Three candidate layouts for Organising

The data change is the same for all three: a small organisations registry (for example in `src/content/`), each with `slug`, `name`, `role` (co-founder, organiser), `from`, `to`, `status` (`active` / `closed`), optional `successor` (slug) and `url` / `archiveUrl`. `talks.json` already carries `host` on each organised event, so events join to it without new fields.

### Layout A: one block per organisation (recommended)

```
Organising
  [Active org]           Since 2026 · Co-founder              (website)
    one-line what it is
    14 Feb   Meetup name                 Verona
  Schrodinger Hat        2022 to 2026 · Co-founder · Closed, succeeded by [Active org]
    one-line what it was; 100+ speakers, events in schools
    Open Source Day: 5 editions, Florence, 2022 to 2026   (photo)
    2026  14 May  Open Source Day        Conference   Florence
          ...     Meetup name            Meetup       Milan
  Also organised
    2026  27 Jun  AI for Security Hackathon (with RedCarbon)  Turin
```

- Pros: grouping by organisation follows proximity (2.2); the status lives once, next to the name (2.8); active first (2.4); three levels (section, organisation, row) (2.2); all events visible (2.6); a successor is one new block on top with a "succeeded by" link on the old one.
- Cons: the page gets longer than today's folded cards; an organisation with one event looks thin (handled by the "Also organised" group for one-offs such as the employer hackathon).

### Layout B: one chronological table with an Organisation column

```
When        Event                  Organisation        Kind        Where
2026 27 Jun AI for Security Hack.  RedCarbon           Hackathon   Turin
     14 May Open Source Day        Schrodinger Hat     Conference  Florence
```

- Pros: closest to the existing On stage table, so the page is consistent (2.3); one sorted list, newest first (2.4); cheapest to build.
- Cons: the organisation is a repeated cell, not a group, so it does not read as "under which flag" (2.2, "grouping together unrelated elements may camouflage them"); there is no natural place for the lifecycle except repeating it on every row, which the indicator rule warns against (2.8).

### Layout C: lineage strip on top, then cards per organisation

```
2022 ━━━━━━━━━━ Schrodinger Hat ━━━━━━━━━━ 2026 → [Active org] ━━ now
```
Then one card per organisation (name, years, status, counts, latest event), with the full list per card behind a disclosure.

- Pros: the succession is visible at a glance, which no reference site does; it tells the story of "closed, then succeeded by" in one picture.
- Cons: cards for homogeneous records go against 2.3; the full lists go behind disclosures again (2.6); a horizontal strip is hard at phone width and adds a fourth visual level (2.2). It is also the most code.

**Pick A.** If the lineage story matters, take the one good idea from C into A as text: the "Closed, succeeded by [Active org]" line on the old block and "Continues the work of Schrodinger Hat" on the new one. Do not build the strip.

Details for A:

- Order: active organisations first, then closed ones by end year, newest first; one-off events with other hosts last under "Also organised".
- The lifecycle line is plain words: "Since 2026", "2022 to 2026 · Closed". Before the successor is public, the Schrodinger Hat line says only "Closed"; the "succeeded by" link appears when the successor's entry is added.
- Keep the Open Source Day photo and the series line inside the Schrodinger Hat block, not as a separate kind card.
- Drop `organisedByKind()` cards; keep the "kind" as a column in the rows.
- Link each organisation to its site, and to an archive snapshot once the site is gone (Remy Sharp pattern).
- Update the short and long bios in the speaker kit at the same time, so they name the same organisations with the same years.
- Fix the JSON-LD: `organizer` is currently set to the event name for every entry; for organised events it can point to the organisation.

## 5. One page or two?

**Keep one page.** Reasons:

- The visitor is the same: an organiser or CfP reviewer deciding whether to invite Davide. Talks, organising and the speaker kit together answer that, and the page already has anchors (`#organising`, `#speaker-kit`) for direct links.
- The sizes are small (33 talk entries, 15 organised events) and well under the ~100-item "view all" ceiling ([View all](https://www.nngroup.com/articles/item-list-view-all/)).
- Only one reference site splits organising onto another page in a way that works (Santala's /work), and the sites that put organising elsewhere tend to bury it (Wadella's bio, Mazur's external link).

**When to revisit:** if the active organisation grows its own page-worthy content (a schedule of upcoming meetups, photos, numbers), give it a section with a "next event" line on `/sharing` first; split into its own page only when that section outgrows the others. The registry model above makes that move cheap.

## Sources

All fetched 2026-12-23.

**Site files read:** `src/app/(site)/sharing/page.tsx`, `src/lib/sharing.ts`, `src/content/talks.json`.

**NN/g:**

- [Text Scanning Patterns: Eyetracking Evidence](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/)
- [F-Shaped Pattern of Reading on the Web](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
- [How Users Read on the Web](https://www.nngroup.com/articles/how-users-read-on-the-web/)
- [The Layer-Cake Pattern of Scanning Content on the Web](https://www.nngroup.com/articles/layer-cake-pattern-scanning/)
- [Proximity Principle in Visual Design](https://www.nngroup.com/articles/gestalt-proximity/)
- [The Principle of Common Region](https://www.nngroup.com/articles/common-region/)
- [Visual Hierarchy in UX: Definition](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
- [Cards: UI-Component Definition](https://www.nngroup.com/articles/cards-component/)
- [Data Tables: Four Major User Tasks](https://www.nngroup.com/articles/data-tables/)
- [Comparison Tables for Products, Services, and Features](https://www.nngroup.com/articles/comparison-tables/)
- [Press Releases and News Items Online](https://www.nngroup.com/articles/online-press-releases-and-news/)
- [Status Trackers and Progress Updates](https://www.nngroup.com/articles/status-tracker-progress-update/)
- [Filters vs. Facets: Definitions](https://www.nngroup.com/articles/filters-vs-facets/)
- [Users' Pagination Preferences and "View All"](https://www.nngroup.com/articles/item-list-view-all/)
- [Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/)
- [Accordions on Desktop: When and How to Use](https://www.nngroup.com/articles/accordions-on-desktop/)
- [Information Scent](https://www.nngroup.com/articles/information-scent/)
- [Headings Are Pick-Up Lines](https://www.nngroup.com/articles/headings-pickup-lines/)
- [Indicators, Validations, and Notifications](https://www.nngroup.com/articles/indicators-validations-notifications/)
- ["About Us" Information on Websites](https://www.nngroup.com/articles/about-us-information-on-websites/)
- [Trustworthiness in Web Design: 4 Credibility Factors](https://www.nngroup.com/articles/trustworthy-design/)
- [5 Steps to Creating a UX-Design Portfolio](https://www.nngroup.com/articles/ux-design-portfolios/)
- [Photos as Web Content](https://www.nngroup.com/articles/photos-as-web-content/)

**Reference sites:**

- [gauravmakhecha.com/talks](https://www.gauravmakhecha.com/talks/)
- [stefancosma.xyz/speaking](https://stefancosma.xyz/speaking/)
- [chris-ayers.com/speaking](https://chris-ayers.com/speaking/)
- [hamatti.org/work](https://hamatti.org/work) and [hamatti.org/speaking](https://hamatti.org/speaking)
- [lws.io](https://lws.io/)
- [jenniferwadella.com](https://jenniferwadella.com/) and [jenniferwadella.com/speaking](https://jenniferwadella.com/speaking)
- [ncorti.com/talks](https://ncorti.com/talks) and [ncorti.com/about](https://ncorti.com/about)
- [end3r.com/speaking](https://end3r.com/speaking/)
- [zachleat.com/web/speaking](https://www.zachleat.com/web/speaking/)
- [loige.co/speaking](https://loige.co/speaking)
- [remysharp.com/talks](https://remysharp.com/talks)
- [adactio.com/about/speaking](https://adactio.com/about/speaking/) and [adactio.com/about](https://adactio.com/about/)

Tried and dropped (404, DNS failure, timeout, or no organising section): floordrees.com, swyx.io/speaking, hidde.blog/talks, hiddedevries.nl, bram.us/speaking, cassidoo.co/talks, sebastiano.dev/about, tessamero.com, pareshmayani.com, remotesynthesis.com, ceceliacreates.netlify.app, treyhunner.com/talks, jefftriplett.com, lucamezzalira.com/about, mandymichael.com, carmenh.dev.
