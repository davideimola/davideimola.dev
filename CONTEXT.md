# davideimola.dev

The personal site: a portfolio, a blog, and the Factory that turns editorial artifacts into published pages. This glossary holds the terms that are specific to this site and would otherwise be guessed at. It is a glossary only: no implementation detail, no decisions (those live in `docs/adr/`).

## CV

**CV Record**:
The structured data describing Davide's professional history. The single source of truth: every view of the CV, on the site or on paper, derives from it.
_Avoid_: CV data, resume, curriculum

**Rendering**:
A view derived from the CV Record. The PDF is one Rendering, the `/cv` page is another. A Rendering never holds facts of its own.
_Avoid_: version, export, output, format

**Register**:
The voice a Rendering is written in. The same fact is stated narratively on `/about` (prose, first person) and schematically on `/cv` (dense, scannable). Both registers can live in the CV Record as separate fields, because they say the same thing in different ways.
_Avoid_: tone, style, variant

**Employment**:
A full-time job, held as Davide's primary occupation for its whole period.
_Avoid_: job, position, role

**Freelance**:
A paid engagement taken on alongside an Employment, scoped to a project rather than a position. Overlapping dates with an Employment are expected and are not a conflict.
_Avoid_: consulting, contract work, side gig, moonlighting

**Volunteering**:
Unpaid work for a community or non-profit. Sits outside the paid history and is never counted as Employment, however substantial it is. The Community section of `/about` is the narrative Register of the same entries.
_Avoid_: community work, activism

**Trajectory**:
The professional history told as a story rather than a list: an ordered set of Phases, held in the CV Record and rendered only on `/about`.
_Avoid_: timeline, career path, journey

**Phase**:
One step of the Trajectory: where he was, what it taught him, where it led. It references the engagements it covers instead of restating them, so its period is derived and only its prose is its own. Two Phases can cover the same engagement when a promotion changed the story.
_Avoid_: chapter, stage, milestone, era

## Blog

**Syndicated copy**:
A post republished on another platform (dev.to) to reach its readers. It says exactly what the post says, adapted only to what the platform can display, names the post as its original, and holds no words of its own: a fix to the post is a fix to every Syndicated copy.
_Avoid_: cross-post, mirror, dev.to version, repost

## Sharing

**Host**:
The organisation an organised event is run for: a community, an association or an employer. Every organised event has exactly one Host, the one it was run under at the time. Hosts are independent of each other: none continues or replaces another, even when the same people organise both.
_Avoid_: flag, banner, affiliation, organiser, community (an employer is a Host too)

**Series**:
A recurring event of one Host, counted in editions. Open Source Day is a Series of Schrodinger Hat, not a Host of its own.
_Avoid_: flagship, brand, conference (one edition is a conference; the Series is all of them)
