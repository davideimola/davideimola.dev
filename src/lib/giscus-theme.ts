// The giscus theme, built from the brand tokens. Giscus renders in its own
// iframe on giscus.app, so it cannot read the site's CSS variables or fonts:
// the theme is a stylesheet the widget fetches by URL, served by the
// /giscus-theme.css and /giscus-theme-dark.css routes. Building it here from
// tokens.json means it never drifts from the brand the way a copied file did.
import tokens from "@davideimola/brand/tokens.json";

type Mode = "light" | "dark";

// Iframes do not inherit the page's fonts, so the theme loads its own: from this
// site, never Google Fonts, so a reader's browser does not contact Google. The
// paths are relative to the stylesheet, and Vercel serves public/ with an open
// CORS header, which a font fetched from giscus.app needs.
const FONTS = [
  ["Schibsted Grotesk", 400, "SchibstedGrotesk-Regular"],
  ["Schibsted Grotesk", 600, "SchibstedGrotesk-SemiBold"],
  ["Schibsted Grotesk", 700, "SchibstedGrotesk-Bold"],
  ["IBM Plex Mono", 400, "IBMPlexMono-Regular"],
  ["IBM Plex Mono", 500, "IBMPlexMono-Medium"],
]
  .map(
    ([family, weight, file]) =>
      `@font-face { font-family: "${family}"; font-weight: ${weight}; font-display: swap; src: url("/fonts/${file}.ttf") format("truetype"); }`
  )
  .join("\n");

const TOKENS = [
  "bg",
  "surface",
  "surface-inline",
  "border",
  "rule",
  "fg",
  "fg-body",
  "fg-muted",
  "fg-subtle",
  "accent",
  "code-string",
] as const;

export function giscusThemeCss(mode: Mode): string {
  const palette = tokens.color[mode] as Record<string, string>;
  const values = TOKENS.map((name) => `  --di-${name}: ${palette[name]};`).join("\n");
  return `${FONTS}

:root {
${values}

${VARIABLES}
}

${RULES}
`;
}

// GitHub's Primer variables mapped onto the brand. The rules below carry
// !important on fonts because giscus links its own stylesheet after this one,
// and at equal specificity the later file wins.
const VARIABLES = `  --color-canvas-default: var(--di-surface);
  --color-canvas-subtle: var(--di-bg);
  --color-canvas-inset: var(--di-bg);
  --color-canvas-overlay: var(--di-surface);
  --color-border-default: var(--di-border);
  --color-border-muted: var(--di-border);
  --color-fg-default: var(--di-fg-body);
  --color-fg-muted: var(--di-fg-muted);
  --color-fg-subtle: var(--di-fg-subtle);
  --color-fg-on-emphasis: var(--di-bg);

  /* Accent is ink: red is the knot's and the marker's, links turn red on hover only */
  --color-accent-fg: var(--di-fg);
  --color-accent-emphasis: var(--di-fg);
  --color-accent-muted: var(--di-border);
  --color-accent-subtle: var(--di-surface-inline);

  --color-btn-text: var(--di-fg);
  --color-btn-bg: var(--di-surface);
  --color-btn-border: var(--di-fg);
  --color-btn-hover-bg: var(--di-surface-inline);
  --color-btn-hover-border: var(--di-fg);
  --color-btn-active-bg: var(--di-surface-inline);
  --color-btn-active-border: var(--di-fg);
  --color-btn-shadow: none;
  --color-btn-inset-shadow: none;
  --color-btn-focused-shadow: 0 0 0 2px var(--di-fg);

  --color-btn-primary-text: var(--di-bg);
  --color-btn-primary-bg: var(--di-fg);
  --color-btn-primary-border: var(--di-fg);
  --color-btn-primary-hover-bg: var(--di-fg-body);
  --color-btn-primary-hover-border: var(--di-fg-body);
  --color-btn-primary-selected-bg: var(--di-fg-body);
  --color-btn-primary-disabled-text: var(--di-bg);
  --color-btn-primary-disabled-bg: var(--di-fg-subtle);
  --color-btn-primary-disabled-border: var(--di-fg-subtle);
  --color-btn-primary-focused-border: var(--di-fg);
  --color-btn-primary-icon: var(--di-bg);
  --color-btn-primary-shadow: none;
  --color-btn-primary-inset-shadow: none;
  --color-btn-primary-focused-shadow: 0 0 0 2px var(--di-fg);

  --color-input-bg: var(--di-surface);
  --color-input-disabled-bg: var(--di-bg);
  --color-input-border: var(--di-fg);
  --color-input-focus-border: var(--di-fg);
  --color-input-placeholder: var(--di-fg-subtle);
  --color-input-shadow: none;

  --color-neutral-emphasis-plus: var(--di-fg);
  --color-neutral-emphasis: var(--di-fg-muted);
  --color-neutral-muted: var(--di-surface-inline);
  --color-neutral-subtle: var(--di-bg);

  --color-danger-fg: var(--di-accent);
  --color-danger-emphasis: var(--di-accent);
  --color-danger-muted: var(--di-surface-inline);
  --color-danger-subtle: var(--di-bg);

  --color-success-fg: var(--di-code-string);
  --color-success-emphasis: var(--di-code-string);
  --color-success-muted: var(--di-surface-inline);
  --color-success-subtle: var(--di-bg);

  /* Code: keywords may be red, strings green, everything else ink */
  --color-prettylights-syntax-comment: var(--di-fg-subtle);
  --color-prettylights-syntax-constant: var(--di-fg);
  --color-prettylights-syntax-entity: var(--di-fg);
  --color-prettylights-syntax-storage-modifier-import: var(--di-fg);
  --color-prettylights-syntax-entity-tag: var(--di-fg);
  --color-prettylights-syntax-keyword: var(--di-accent);
  --color-prettylights-syntax-string: var(--di-code-string);
  --color-prettylights-syntax-variable: var(--di-fg);
  --color-prettylights-syntax-string-regexp: var(--di-code-string);
  --color-prettylights-syntax-markup-heading: var(--di-fg);
  --color-prettylights-syntax-markup-bold: var(--di-fg);
  --color-prettylights-syntax-markup-italic: var(--di-fg);
  --color-prettylights-syntax-markup-deleted-bg: var(--di-surface-inline);
  --color-prettylights-syntax-markup-deleted-text: var(--di-accent);
  --color-prettylights-syntax-markup-inserted-bg: var(--di-surface-inline);
  --color-prettylights-syntax-markup-inserted-text: var(--di-code-string);
  --color-prettylights-syntax-markup-changed-bg: var(--di-surface-inline);
  --color-prettylights-syntax-markup-changed-text: var(--di-fg);
  --color-prettylights-syntax-markup-ignored-text: var(--di-fg-subtle);
  --color-prettylights-syntax-markup-ignored-bg: var(--di-bg);
  --color-prettylights-syntax-meta-diff-range: var(--di-fg-muted);
  --color-prettylights-syntax-brackethighlighter-angle: var(--di-fg-muted);
  --color-prettylights-syntax-brackethighlighter-unmatched: var(--di-accent);
  --color-prettylights-syntax-sublimelinter-gutter-mark: var(--di-fg-subtle);
  --color-prettylights-syntax-constant-other-reference-link: var(--di-fg-muted);
  --color-prettylights-syntax-invalid-illegal-text: var(--di-bg);
  --color-prettylights-syntax-invalid-illegal-bg: var(--di-accent);
  --color-prettylights-syntax-carriage-return-text: var(--di-bg);
  --color-prettylights-syntax-carriage-return-bg: var(--di-fg);
  --color-prettylights-syntax-markup-list: var(--di-fg);`;

const RULES = `body {
  font-family: "Schibsted Grotesk", ui-sans-serif, system-ui, sans-serif !important;
  font-size: 15px;
  line-height: 1.6;
  color: var(--di-fg-body);
  background-color: transparent;
}

/* Mono for metadata: names, dates, counts */
.gsc-comment-author,
.gsc-left-header,
.gsc-right-header,
.gsc-reply-count,
.gsc-timeline-item time {
  font-family: "IBM Plex Mono", ui-monospace, monospace !important;
  font-size: 13px;
}

.gsc-comment {
  background-color: var(--di-surface) !important;
  border-color: var(--di-border) !important;
  border-radius: 0 !important;
}

.gsc-comment:hover {
  border-color: var(--di-fg) !important;
}

.gsc-comment-header {
  border-bottom-color: var(--di-border) !important;
  background-color: transparent !important;
}

.gsc-comment-author {
  color: var(--di-fg) !important;
  font-weight: 500;
}

.gsc-comment-content a {
  color: var(--di-fg);
  text-decoration: underline;
}

.gsc-comment-content a:hover {
  color: var(--di-accent);
}

.gsc-comment-content code {
  background-color: var(--di-surface-inline);
  border-radius: 3px;
  padding: 0.1em 0.35em;
  font-family: "IBM Plex Mono", ui-monospace, monospace !important;
  font-size: 13px;
}

.gsc-comment-content pre {
  background-color: var(--di-surface) !important;
  border: 1px solid var(--di-border);
  border-radius: 0;
}

.gsc-replies {
  background-color: var(--di-bg) !important;
  border-color: var(--di-border) !important;
}

.gsc-social-reaction-summary-item {
  background-color: var(--di-surface) !important;
  border-color: var(--di-border) !important;
  color: var(--di-fg-muted) !important;
}

.gsc-social-reaction-summary-item:hover,
.has-reacted .gsc-social-reaction-summary-item {
  border-color: var(--di-fg) !important;
  color: var(--di-fg) !important;
}

/* One frame: a hairline around the box, ink only on the field itself */
.gsc-comment-box {
  border-color: var(--di-border) !important;
  border-radius: 0 !important;
  background-color: var(--di-surface) !important;
}

.gsc-comment-box-textarea-extras {
  border-top: 1px solid var(--di-border) !important;
}

/* Reactions and counts sit on the left, like everything else on the page */
.gsc-reactions {
  align-items: flex-start !important;
  text-align: left !important;
}

.gsc-reactions-count,
.gsc-comments-count {
  font-family: "Schibsted Grotesk", ui-sans-serif, system-ui, sans-serif !important;
  font-weight: 600 !important;
  font-size: 16px !important;
  color: var(--di-fg) !important;
}

.gsc-comment-box-tabs {
  background-color: var(--di-bg) !important;
  border-bottom-color: var(--di-border) !important;
}

.gsc-comment-box-tabs .color-text-link {
  color: var(--di-fg) !important;
  border-bottom: 2px solid var(--di-fg) !important;
}

.gsc-comment-box-textarea {
  background-color: var(--di-surface) !important;
  color: var(--di-fg) !important;
  font-family: "Schibsted Grotesk", ui-sans-serif, system-ui, sans-serif !important;
  font-size: 15px;
}

.gsc-comment-box-bottom {
  background-color: var(--di-bg) !important;
  border-top-color: var(--di-border) !important;
}

.btn {
  font-family: "Schibsted Grotesk", ui-sans-serif, system-ui, sans-serif !important;
  font-weight: 600 !important;
  border-radius: 0 !important;
}

.gsc-reply-count:hover {
  color: var(--di-accent) !important;
}`;
