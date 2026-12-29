# ADR-0011: The newsletter moves to Substack as Agent on Guard

- **Status:** Accepted
- **Date:** 2026-12-29
- **Supersedes:** ADR-0002 on where the content and the archive live; ADR-0006 on delivery and on decision 6 (no measurement), for the new newsletter only

## Context

The newsletter sent from this site (ADR-0002, ADR-0006) went out twice and has three subscribers. It was a digest of what the site already publishes, and nobody finds a newsletter that lives alone on a personal site. Keeping it going costs more than it gives.

What Davide wants to write is something else: one topic at a time on AI and security, new writing instead of a harvest. That needs a place where people can come across it and subscribe on purpose, and a list that can be taken elsewhere. A LinkedIn newsletter was weighed: it gathers subscribers fast through automatic invites, then loses their attention. Substack is slower, but its readers chose to be there, and its list can be exported.

## Decision

1. **Agent on Guard** is a separate newsletter, on `agentonguard.substack.com`. Its writing, archive, list and emails all live there. It is not a digest of the site, and the site does not copy its editions.
2. The site only points at it, through `src/lib/agent-on-guard.ts`: the card on the home page, on `/ai-security` and under every post, a row on `/links`, the footer, the search and the footer of the dev.to copies.
3. The subscribe form, its server action and the `/newsletter` index are gone. `/newsletter` redirects to Substack. The two issues sent from here kept their pages at first, because the emails link to them; they were removed the same day, with `/newsletter/confirmed`, and every path under `/newsletter` redirects to Substack. The issues stay in the repo as files.
4. **Existing subscribers are not moved.** They consented to another newsletter, sent without tracking. They are invited, and choose.
5. newsletter-svc, the email templates and `pnpm newsletter:draft` stay until those subscribers have been told, which may take one last issue. Removing them, the list and its backups is a separate change.

## Consequences

- Substack measures opens and clicks. ADR-0006 ruled that out for the email sent from here, and that still holds for it. The privacy page says who does what.
- The site no longer knows who subscribes. It counts the clicks through (`newsletter-visit`), nothing more.
- Turnstile is left on the contact form only.
- Changing the footer of the dev.to copies makes the daily sync rewrite every published copy once.
