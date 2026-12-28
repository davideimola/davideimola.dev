# Motion and Three.js: skills, library facts and rules for a WebGL canvas

**Research date: 2026-12-28.** Versions, browser support and skill contents below were checked against the primary source linked next to them on this date. Skills change without notice (they are read from a repo's default branch), so re-read a `SKILL.md` before installing it months from now.

Scope: davideimola.dev, Next.js 16.4.6 App Router, React 19.3.1, `motion` 14.14.0, Tailwind v4, Vercel. The brand is ink line art on paper with one red detail. A drawing plays once, never loops, and appears complete under reduced motion ([brand.md](https://github.com/davideimola/brand/blob/main/docs/brand.md)).

Method: skills were read as files from shallow clones, never installed or run. Bundle sizes were measured in a scratch project. Items marked **Inference** are conclusions, not quotes from a source.

## TL;DR / Recommendation

- **Install four skills:** `threejs-fundamentals`, `threejs-geometry`, `vercel-react-view-transitions`, `emil-design-eng`. All are MIT, and their folders hold only Markdown plus one metadata JSON: no scripts.
- **Use plain `three` with `WebGLRenderer` for one or two drawings.** It costs about 135 kB gzipped. React Three Fiber with `<Canvas>` brings the total to about 254 kB.
- **View transitions need no config.** The `experimental.viewTransition` flag was removed in Next 16.3.0, and `<ViewTransition>` is stable in React 19.3.
- **One gap to close first:** the site's reduced-motion CSS does not reach `::view-transition-*` pseudo-elements (section 3).
- **Skip GSAP.** It is free for this site, but `motion` and CSS already cover the need.

## 1. Agent skills

### Install

```bash
npx skills add CloudAI-X/threejs-skills --skill threejs-fundamentals -g -y
npx skills add CloudAI-X/threejs-skills --skill threejs-geometry -g -y
npx skills add vercel-labs/agent-skills --skill vercel-react-view-transitions -g -y
npx skills add emilkowalski/skills --skill emil-design-eng -g -y
```

`-g` installs for the user, so these load in every project, work repos included. `-y` skips the prompts. The CLI sends anonymous telemetry and security-audit requests; prefix with `DISABLE_TELEMETRY=1` to turn both off ([skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/troubleshooting.md#telemetry)).

### Comparison

| Repo (commit read) | Covers | Matches current versions? | Safety | Licence | Verdict |
|---|---|---|---|---|---|
| [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) (`9dd1234`) | 18 skills, one per three.js topic, one for R3F | Yes: targets r188, fiber 9.8, drei 10.7. Spot checks against the 0.188 source held | No scripts. `threejs-asset-pipeline` suggests `npx` tools | MIT | **Install two** |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-view-transitions) (`18e8440`) | React `<ViewTransition>`, Next.js, CSS recipes | Yes: stable in 19.3, tells you not to add the old flag | No scripts in this skill | MIT, stated in the frontmatter and README; no LICENSE file | **Install one** |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) (`3ee2f06`) | Whether to animate, easing, duration, exits, review | Yes for `motion`: cites 14.2 accelerated transforms, which the [changelog](https://github.com/motiondivision/motion/blob/main/CHANGELOG.md) confirms. No three.js | No scripts in the skills read | MIT | **Install one** |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) (`aed9cfd`) | GSAP core, React, ScrollTrigger, plugins | Not checked in depth (GSAP is not used here) | No scripts, but it steers library choice | MIT | Skip |
| [AThevon/genjutsu](https://github.com/AThevon/genjutsu) (`49f988c`) | Full creative pipelines plus internal modules | Mostly: verified 2026-09-08 against r187 and fiber 9 | Broadest reach of the six (below) | MIT | Skip |
| [Mindrally/skills `three-js`](https://github.com/Mindrally/skills/blob/main/three-js/SKILL.md) (`7682ca7`) | 2.5 kB of generic bullets | No code and no versions to check | No scripts | Apache-2.0 | Skip |

### Why these four, and what to override

The brand rules win over every skill. Known conflicts:

- **`threejs-fundamentals`**: setup, colour, disposal, r188 deprecations. Its examples spin a cube in an endless `setAnimationLoop` and the first one uses the raw device pixel ratio. Do not copy either (section 4).
- **`threejs-geometry`**: worth it for one fact that decides line art here. `LineBasicMaterial.linewidth` is ignored, so lines are always 1 px ([source](https://github.com/mrdoob/three.js/blob/r188/src/materials/LineBasicMaterial.js)). Thicker ink needs `Line2` or `LineSegments2` from `three/addons/lines/`.
- **`vercel-react-view-transitions`**: named in the [Next.js guide](https://nextjs.org/docs/app/guides/view-transitions). It says to implement *all* applicable patterns; on this site use only the shared-element morph and perhaps a crossfade. Skip its 60 px slides and blur.
- **`emil-design-eng`**: its first gate is "should this animate at all?", which suits a quiet brand. It brings its own easing curves, so tell the agent to use the brand's. It prefers a gentler animation under reduced motion, while the brand shows the finished drawing.

### Why skip the rest

- **`threejs-react-three-fiber`** (CloudAI-X): accurate, but useful only if the site adopts R3F. Install it then, not now.
- **`threejs-performance`** (CloudAI-X): accurate, but about draw calls, instancing and large scenes. One line drawing does not need it.
- **`gsap-*`**: `gsap-core` and `gsap-react` tell the agent to recommend GSAP whenever the user asks for React animation without naming a library ([source](https://github.com/greensock/gsap-skills/blob/main/skills/gsap-react/SKILL.md)). Installed user-wide, that would push a second animation library into every project.
- **genjutsu**: not malicious, and its README is open about [what runs locally](https://github.com/AThevon/genjutsu#privacy). It is far too large for this job:
  - `bunshin` requests Bash, Write, WebFetch, Agent and Workflow, and reports one run at about 10.5M subagent tokens ([source](https://github.com/AThevon/genjutsu/blob/main/skills/bunshin/SKILL.md)).
  - It runs Python and Node scripts, including a local web server and a headless Chrome driver.
  - The Three.js module is internal, and the README says `npx skills add AThevon/genjutsu` installs the skills without their modules.
  - Worth reading, not installing: [`webgl-surface`](https://github.com/AThevon/genjutsu/blob/main/skills/_jutsu/webgl-surface/SKILL.md), a good checklist for fallbacks and resting state.
- **Mindrally `three-js`**: also imposes unrelated style (Vite, Next UI, no semicolons) that would fight this repo's Biome setup.

No prompt injection, credential access or hidden network call was found in the skill files read. That covers the files named above, not every file in the six repos.

## 2. Library facts

### Bundle cost

Measured with esbuild (minified, ES2022, production, gzip level 9; kB = 1000 bytes), using three 0.188.0, fiber 9.8.2, React 19.3.1 and GSAP 3.15.1. Each entry is a minimal scene. Next.js chunks will differ slightly.

| Entry | Minified | Gzip | Brotli |
|---|---|---|---|
| `three`, `WebGLRenderer`, one mesh | 542 kB | **135 kB** | 112 kB |
| `three`, `WebGLRenderer`, `LineSegments` (1 px) | 546 kB | 136 kB | 113 kB |
| `three`, `LineSegments2` addon (thick lines) | 571 kB | 143 kB | 118 kB |
| `three/webgpu`, `WebGPURenderer`, one mesh | 841 kB | 230 kB | 187 kB |
| R3F `<Canvas>`, React excluded, three included | 950 kB | **254 kB** | not measured |
| R3F `createRoot` + `extend` of 3 classes, React excluded, three included | 718 kB | 191 kB | not measured |
| `gsap` core | 71 kB | 28 kB | 25 kB |
| `gsap` + ScrollTrigger | 116 kB | 46 kB | 41 kB |

- R3F with `<Canvas>` adds about **119 kB gzipped** on top of three. The `createRoot` route adds about 56 kB: it registers only the classes you pass.
- Tree-shaking helps little: the renderer is most of the 135 kB. Importing from `three/src` gave 140 kB, no better.

### Renderer status

- `WebGPURenderer` is "still in an experimental state", while `WebGLRenderer` is "still maintained and the recommended choice for pure WebGL 2 applications", with no larger new features planned ([three.js manual](https://threejs.org/manual/pages/webgpurenderer)).
- WebGPU itself is not Baseline: support is "limited", with no full Firefox release listed ([webstatus.dev](https://webstatus.dev/features/webgpu)). The renderer falls back to WebGL 2.
- **Choose `WebGLRenderer`.** It is 95 kB lighter and nothing here needs WebGPU.

### React Three Fiber

- fiber 9.8.2 accepts `react` and `react-dom` `>=19 <19.4` and `three >=0.156` ([npm](https://www.npmjs.com/package/@react-three/fiber)). React 19.3.1 fits; **React 19.4 will not until fiber widens the range**, which would hold back a React upgrade.
- fiber 10 is in beta ([releases](https://github.com/pmndrs/react-three-fiber/releases)).
- `frameloop="demand"` renders only when props change or `invalidate()` is called; direct mutations need `invalidate()` ([R3F docs](https://r3f.docs.pmnd.rs/advanced/scaling-performance)). Without R3F, the equivalent is calling `render()` only when something changed ([three.js manual](https://threejs.org/manual/pages/rendering-on-demand)).
- fiber 9.8.2 still creates a `THREE.Clock`, deprecated since r183, so it logs a console warning ([Clock source](https://github.com/mrdoob/three.js/blob/r188/src/core/Clock.js)).

### GSAP licence

Free here. The [standard licence](https://gsap.com/community/standard-license/) allows use on any website, commercial use and former members-only plugins included. It is not an open source licence: Webflow owns it and forbids use in no-code animation builders that compete with Webflow.

## 3. View transitions and scroll-driven CSS

### Next.js and React

- `experimental.viewTransition` was "introduced in 15.2.0 and removed in 16.3.0"; the instruction is to remove the flag (`node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md`, installed 16.4.6). Do not add it to `next.config.ts`.
- `<ViewTransition>` and `addTransitionType` became stable in React 19.3.0 on 2026-09-09 ([React changelog](https://github.com/facebook/react/blob/main/CHANGELOG.md)).
- App Router navigations activate it automatically. `<Link transitionTypes={[...]}>` tags a navigation ([Next.js guide](https://nextjs.org/docs/app/guides/view-transitions)).
- A shared-element morph plays only if the destination renders in the same commit, which prefetched pages do. Otherwise the enter animation runs. Browser back and forward carry no transition type (same guide).
- Set `default="none"` with an explicit `share` on named elements. Otherwise each one crossfades on every transition (same guide).

### Reduced motion gap in this repo

React does not disable these animations for reduced motion ([React docs](https://react.dev/reference/react/ViewTransition)). The block in `src/app/globals.css` targets `*, *::before, *::after`, which does not match the view transition pseudo-elements. Add the rule from the Next.js guide in the same change as the first `<ViewTransition>`:

```css
@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(*),
  ::view-transition-new(*),
  ::view-transition-group(*) {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
  }
}
```

### Browser support

| Feature | Chrome / Edge | Safari | Firefox | Baseline |
|---|---|---|---|---|
| [Same-document view transitions](https://webstatus.dev/features/view-transitions) | 111 | 18 | 144 | Newly available, 2025-10-14 |
| [Transition types](https://developer.mozilla.org/en-US/docs/Web/API/ViewTransition/types) | 125 | 18.2 | 147 | not checked |
| [`view-transition-class`](https://developer.mozilla.org/en-US/docs/Web/CSS/view-transition-class) | 125 | 18.2 | 144 | not checked |
| [Cross-document view transitions](https://webstatus.dev/features/cross-document-view-transitions) | 126 | 18.2 | 162 | Newly available, 2026-12-08 |
| [Scroll-driven animations](https://webstatus.dev/features/scroll-driven-animations) | 115 | 26 | 159 | Newly available, 2026-10-27 |

The two rows without a Baseline date come from [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.14.

- View transitions degrade to an instant swap, so they are safe to ship now.
- Scroll-driven animations reached Firefox only two months ago. Wrap them in `@supports (animation-timeline: view())` and keep the unanimated state complete.
- **Inference:** they also fit the brand poorly. Their progress follows the scroll position and reverses, while the brand draws once. The existing `IntersectionObserver` components already do that.

## 4. Rules for a WebGL canvas on a content page

1. **The canvas is never the content.** Server-render a static SVG or image of the finished drawing in the same box. Give the wrapper the text alternative and mark the canvas `aria-hidden="true"`.
2. **Keep it out of LCP.** `<canvas>` is not among the [element types LCP considers](https://web.dev/articles/lcp): images, SVG images, video, CSS background images and text blocks. The risk is indirect, since 135 kB of script competes with the real LCP element. The target is 2.5 s or less at the 75th percentile.
3. **Load it late.** Use a dynamic `import()` from a client component once an `IntersectionObserver` says the box is near. A component rendered only from browser state stays out of the server render, so `ssr: false` is not needed ([Next.js lazy loading](https://nextjs.org/docs/app/guides/lazy-loading)). Reserve the box size to avoid layout shift.
4. **Check reduced motion before importing.** If it is set, keep the static drawing and download nothing. Listen for changes too. CSS rules and `MotionConfig` do not reach a canvas.
5. **Play once, then stop.** Run `requestAnimationFrame` for the length of the drawing, render the last frame and stop. After that, render only on resize or theme change. Pause when the tab is hidden or the box leaves the viewport.
6. **Stay under five seconds.** [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) (level A) requires a pause, stop or hide control for motion that starts automatically, lasts more than five seconds and sits beside other content. The brand's 1.2 s is well inside.
7. **Let interaction motion be disabled.** [WCAG 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) (level AAA) covers motion triggered by interaction, with scrolling as an example. Rule 4 covers it.
8. **Cap the pixel ratio at 2.** Shaded pixels grow with its square: ratio 3 costs 2.25 times ratio 2. R3F already defaults to `[1, 2]` ([Canvas docs](https://r3f.docs.pmnd.rs/api/canvas)); plain three needs `setPixelRatio(Math.min(devicePixelRatio, 2))`. **Inference:** try 1.5 on phones and compare the lines by eye.
9. **Handle context loss.** Browsers can drop a context, for example when GPU memory runs out ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)). three already calls `preventDefault()` on `webglcontextlost`, which allows a restore ([source](https://github.com/mrdoob/three.js/blob/r188/src/renderers/WebGLRenderer.js)). The page must still show the static drawing on that event, and when creating the context throws.
10. **Clean up on unmount.** Dispose geometries, materials and the renderer, then call `forceContextLoss()`. MDN advises losing contexts eagerly once done (same MDN page). Use one canvas per page.
11. **Leave `powerPreference` at its default.** Plain three uses `default` ([docs](https://threejs.org/docs/pages/WebGLRenderer.html)); R3F asks for `high-performance`, which a small drawing does not need.

## Verdict

Start with view transitions: no bundle cost, stable APIs and a safe fallback. Use one shared-element morph, for example from a post card's cover to the post, and ship the reduced-motion rule with it.

Then add **one** Three.js drawing with plain `three` and `WebGLRenderer`, lazy-loaded over a static SVG, played once and stopped. It has to earn its 135 kB by showing real depth or a change of viewpoint. If it only traces lines on a flat plane, the brand's SVG draw animation already does that for free.

Revisit R3F only if several scenes need shared React state. GSAP and WebGPU have no job here today.
