# ADR-0010: Every page opens light, dark on request

- **Status:** Accepted
- **Date:** 2026-12-28

## Context

[ADR-0004](0004-rebrand-light-first-brand-package.md) made light the default but let `prefers-color-scheme` decide until the visitor touched the toggle. In practice a visitor with a dark system never saw the light site. The identity is ink on paper: the drawings, the photos and the akane red are made for that ground, and since [ADR-0009](0009-drawings-built-as-objects.md) the drawings carry much more of the site.

Removing dark altogether was considered. It would cost the people who read long posts at night, and it would save little: the night twins of the covers are generated.

## Decision

1. The root layout serves `<html data-theme="light">`. The system preference is not asked anywhere on the page.
2. The toggle stays. The pick is kept in `localStorage` and applied before first paint, as before; a visitor who had already picked dark keeps it.
3. The favicon still follows the system, because it sits on the browser's own chrome and not on the page.

## Consequences

- A visitor with a dark system gets a light page on the first visit, and is one click from dark.
- Without JavaScript the site is light.
- `dark:` matches `[data-theme="dark"]` only. New code reads the theme from the attribute, never from `prefers-color-scheme`.
