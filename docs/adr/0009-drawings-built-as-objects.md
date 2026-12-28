# ADR-0009: Draw the covers from 3D scenes, and let some of them come alive

- **Status:** Accepted
- **Date:** 2026-12-28

## Context

The site was still, apart from the brand's own small gestures, and the covers were SVG files drawn one by one, each with its own idea of perspective. We wanted more life without losing what the brand is: ink on paper, one red detail, drawings that draw themselves.

Prototyped on the branch `prototype/motion-3d`: five homes, three treatments of the portrait, three openings for `/about`, page transitions, and a cover style in depth.

## Decision

1. A drawing is a scene of three.js geometry called with a pen. The brand package owns the pens (`@davideimola/brand/objects`): one looks at the scene from the front, hides what is behind and writes SVG strokes; the other shows it on a WebGL canvas. The scenes live here, in `src/drawings/`.
2. The files stay the product. `pnpm covers` writes `cover.svg`, its night twin and its PNG, all committed, so pages, dev.to, JSON-LD and feeds read what they always read, and a post page ships no three.js. A test fails when a file is not what its scene draws.
3. Only two places are live: the shelves on `/about` and the Argus cover on `/projects`. The SVG draws itself first and three.js loads after it, so a page never waits for WebGL, and the drawing is the fallback.
4. A cover's address on dev.to carries a hash of its PNG, because dev.to caches by address and the sync compared everything but the cover.

## Consequences

- A new cover is code: a scene of twenty to fifty lines instead of a drawing tool. In exchange every cover shares one perspective and one line, and any of them can become live.
- `three` is a dependency, in lazy chunks only.
- The first sync after this lands rewrites once every published dev.to copy, to give it its new cover.
- Checked in Chromium. The view transitions between pages need a browser that supports them; the others navigate as before.
