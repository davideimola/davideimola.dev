# Homepage layout and purposeful motion: what NN/g says, and what it means for davideimola.dev

**Research date: 2026-12-28.** Every article linked here was opened on this date; quotes were copied from the page text. Rules marked **(inference)** are this document's reading, not an NN/g statement. Lists, tables and grouping for `/sharing` are already covered in `sharing-page-speaker-organizer.md`.

Basis for the audit: `src/app/(site)/page.tsx`, `src/components/sections/`, and headless Chrome captures of the live home at 1440px wide (fold taken at 900px). Pixel positions are approximate. The mobile notes come from the code, not a real device.

## Summary

- The home already gets the hard part right: a plain statement of what Davide does, real content, descriptive links, one main button in the hero. **Re-weight and shorten it; do not reinvent it.**
- Motion belongs on one supporting visual, never on the headline, the text or the scroll.
- The first visual below the hero is an empty box until 35% of it is in view. That is the clearest motion defect today.
- **WebGL is not covered by today's reduced-motion rules**, which reach CSS and `motion/react` only.

## 1. Homepages

- **Say who and what at once.** Use a concise, scannable tagline, not a welcome. "Your tagline should be immediately visible on your homepage." ([Homepage principles](https://www.nngroup.com/articles/homepage-design-principles/))
- **Rank content by position.** Users spent about 57% of viewing time above the fold, 74% in the first two screenfuls and 81% in the first three. Keep major calls to action above the fold. ([Scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/), 2018 data)
- **Show real examples.** "Specifics beat abstractions": show some of the best or most recent content. ([Top 10 homepage guidelines](https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/)) Examples must represent the whole offer. ([Homepage principles](https://www.nngroup.com/articles/homepage-design-principles/))
- **Offer clear starting points for the main 1 to 4 tasks** ([Top 10](https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/)), with a hierarchy among them: "if everything is emphasized, nothing stands out." ([Homepage principles](https://www.nngroup.com/articles/homepage-design-principles/)) NN/g does not prescribe exactly one button.
- **Avoid false floors.** Full-screen heroes, full-width horizontal lines, wide gaps and interruptions can all look like the end of the page. Let the next content peek above the fold. ([Illusion of completeness](https://www.nngroup.com/articles/illusion-of-completeness/))
- **Make headings carry the page.** The layer-cake pattern, scanning headings and then reading the one that matters, is the most effective way to scan short of reading nearly everything. ([Text scanning patterns](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/))
- **Keep the layout standard.** Predictable designs let newcomers learn about you, not about how the site works. ([Homepage principles](https://www.nngroup.com/articles/homepage-design-principles/))
- **Personal sites.** NN/g's closest coverage is about UX portfolios and blogs:
  - Portfolios: decide the top three things a reader should take away; quality over quantity, 3 to 5 projects as case studies. ([UX portfolios](https://www.nngroup.com/articles/ux-design-portfolios/))
  - Blogs: show the author's photo and bio, write titles that make sense out of context, do not bury the classics, do not make the calendar the only navigation. ([Weblog usability](https://www.nngroup.com/articles/weblog-usability-top-ten-mistakes/), 2005)

## 2. Motion

- **When it helps:** feedback, state change, spatial orientation, signifiers. It should be "subtle, unobtrusive, and brief". Surface-level delight "quickly sours". ([Purpose of animation](https://www.nngroup.com/articles/animation-purpose-ux/))
- **When it hurts:** motion in peripheral vision pulls attention involuntarily, and things that change position pull harder than things that fade. ([Animation usability](https://www.nngroup.com/articles/animation-usability/)) On a homepage, moving elements "are often assumed to be ads". ([Homepage principles](https://www.nngroup.com/articles/homepage-design-principles/))
- **Durations:** about 100ms for simple feedback, 200 to 300ms for substantial changes, 100 to 400ms in most cases. "At 500ms, animations start to feel like a real drag." Prefer ease-out. ([Animation duration](https://www.nngroup.com/articles/animation-duration/)) A user-caused effect must begin within 0.1s. ([Animation usability](https://www.nngroup.com/articles/animation-usability/))
- **Repeat views:** the more frequent the animation, the shorter and subtler. ([Animation duration](https://www.nngroup.com/articles/animation-duration/)) Test users say it "was nice the first time, but now it's getting annoying." ([Animation usability](https://www.nngroup.com/articles/animation-usability/))
- **Scroll-triggered:** use it on secondary content, not on text people must wait for, and only the first time down the page. Task-focused visitors tolerate it least. ([Scroll animations](https://www.nngroup.com/articles/scroll-animations/))
- **Scrolljacking:** "more user pain than benefits". Most participants were at least mildly disoriented; altered scrolling plus changing text was the worst case, and mobile made it worse. ([Scrolljacking](https://www.nngroup.com/articles/scrolljacking-101/))
- **Parallax:** users mostly met it with indifference, and some saw blank screens. If used, keep it to background or peripheral images and leave objects in their final position. ([Parallax](https://www.nngroup.com/articles/parallax-usability/))
- **3D:** good for physical objects that must be understood in solid form, bad for navigation and for most abstract information. ([2D is better than 3D](https://www.nngroup.com/articles/2d-is-better-than-3d/)) This is from 1998: its hardware arguments are dated, its point about navigation is not **(inference)**. No NN/g article on decorative WebGL was found in this pass.
- **Reduced motion:** respect the setting "by removing animations". ([Animation duration](https://www.nngroup.com/articles/animation-duration/)) Autoplaying video with motion beyond five seconds needs pause or stop. ([Homepage principles](https://www.nngroup.com/articles/homepage-design-principles/))
- **Loading:** beyond 1 second a delay breaks the flow of thought. ([Response times](https://www.nngroup.com/articles/response-times-3-important-limits/))

## 3. Lists, cards, articles, in-page navigation

- **Lists for uniform items, cards for mixed ones.** Lists scan better, keep ranking visible and take less space. ([Cards](https://www.nngroup.com/articles/cards-component/))
- **Long articles benefit from a table of contents**, labelled "On this page"; short pages do not. ([In-page links](https://www.nngroup.com/articles/in-page-links-content-navigation/))
- **Placement:** sticky in a rail, non-sticky in the main body. A right rail risks being ignored, so keep it plain and labelled. On mobile, move it into the main body. ([Table of contents](https://www.nngroup.com/articles/table-of-contents/))
- **Article text:** meaningful subheadings, short chunks, bullets. ([Text scanning patterns](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/))

## (a) Audit of today's home

| Block (top edge, 1440px) | Keep | Change |
| --- | --- | --- |
| **Hero** (0) | The headline says what he does. Real photo of him at work. Next block peeks above a 900px fold. One button. | The headline promises building, the button offers reading: no button leads to the proof. The mark on "security" is a link but looks like emphasis only. In the phone layout the portrait comes after the button and pushes Building down. |
| **Building** (~690) | Best proof on the page: name, description, facts, command, repo. Rightly second. | The cover is blank until 35% visible, then takes about 1.7s. Description and first bullet both list the scanners. The filled "View on GitHub" weighs as much as the hero button. |
| **Writing** (~1410) | Ruled list, dates, clear titles, topics with counts, "All 16 posts". Closest to the guidance. | All four posts share one topic, so the sample under-represents Go and the retrospectives. Topic labels are quiet for a second way in. |
| **On stage** (~2145) | Next talk first. Real events named. "Invite me to speak" is specific. | Three uniform records are cards; the design system says rows. The title is a creed that does not say "talks". The invite link sits near 2500px, small, at the end of the third screenful. |
| **Community** (~2590) | Real photo, concrete numbers. | Large photo and full block for an association that closed in 2026, beyond the third screenful. The copy says "five editions", the line below says "4 editions". |
| **Newsletter** (~3230) | Says frequency and content, one field, past issues linked. Offer comes after value. | A bordered card after a photo can read as a promo. Acceptable as the last block. |

Across the page:

- **Rhythm:** every band opens with rule, tape, title. Scannable, but equal weight hides priority, and each rule is a mild false-floor risk at container width.
- **Titles:** "Notes from the work" and "What you learn, you must share." need their tape to be understood. The title should work alone.
- **Motion, good:** plays once, no loops, no scrolljacking, reduced motion handled for CSS (`globals.css`) and `motion/react` (`SiteShell`).
- **Motion, to fix:** the 1.2s trace plus red detail is over NN/g's usual range. It is defensible only as supporting art that delays no text **(inference)**. `PageHero` (only `/privacy` and `/newsletter/confirmed` use it, not the home) fades in its own `h1` over 500ms, which contradicts both NN/g and the design system.

## (b) Layout rules

### Home

1. **Headline, role and one primary action are static HTML, visible on first paint.** No reveal on any of them.
2. **Keep the hero under about 80% of the viewport**, with the next block's title and some content showing, on phones too. The 80% is a working target **(inference)**.
3. **One filled button in the hero, one quieter link beside it.** Suggested: "See what I build" and "Read the writing". Elsewhere use link style, except the newsletter submit.
4. **Order by priority: Building, Writing, Talks, then the rest.** The first three, and the speaking invite, fit inside three screenfuls.
5. **Titles name the content**: "Talks" before the creed. Creed and tape are garnish.
6. **One flagship, shown properly.** Cut the duplicate scanner line; keep the other projects to one line.
7. **Writing stays a list**: the three latest plus one evergreen from another topic, labelled as such.
8. **Talks become rows**: date, title, event, city. Put "Invite me to speak" next to the section title.
9. **Community shrinks** to a short past-tense line or compact row linking to `/sharing`. Fix the edition count first.
10. **One animated visual on the page beyond the headline marker**, in the hero's visual column or the Building figure, never both. If in the hero, the portrait stays visible.

### Other pages

- **Writing list:** keep the ruled list, topics and "Start here"; covers stay still, because motion repeated per row gets tedious. Titles never wait for a reveal.
- **Article:** add an "On this page" list in the body on phones, where the rail is hidden today. A cover never delays the text; animate a figure only when the motion explains something.
- **Projects:** flagship as a short case study (problem, role, choices, result), the rest as rows. 3D only if it explains how the thing works.
- **Talks & events:** keep the rows and "Earlier years"; no motion on rows. Link the speaker kit from the header.
- **About:** photo and a two-sentence answer first, then the timeline with descriptive headings. No scroll-driven timeline: it would be scrolljacking with text.

## (c) Three constraints for any 3D or animated element

1. **It explains or supports, and carries nothing alone.** State its purpose in one sentence or drop it. No text, link or navigation lives only in the canvas, and the page is complete without it. ([Purpose](https://www.nngroup.com/articles/animation-purpose-ux/), [2D vs 3D](https://www.nngroup.com/articles/2d-is-better-than-3d/))
2. **It never makes anyone wait or takes the scroll.** Static poster first, same reserved box, 3D loaded after the text; a failure leaves the poster. No blank frame. Feedback starts within 100ms; UI transitions last 100 to 400ms. ([Parallax](https://www.nngroup.com/articles/parallax-usability/), [Duration](https://www.nngroup.com/articles/animation-duration/), [Scrolljacking](https://www.nngroup.com/articles/scrolljacking-101/))
3. **It plays once, then rests, and can be off.** No idle loop, no replay on scroll back, final state directly on repeat visits **(inference from the frequency rule)**. With `prefers-reduced-motion`, render the poster and do not start WebGL: the check must be explicit in JavaScript. Anything moving beyond five seconds gets a visible pause. ([Scroll animations](https://www.nngroup.com/articles/scroll-animations/), [Homepage principles](https://www.nngroup.com/articles/homepage-design-principles/))
