// PROTOTYPE, throwaway: three ways to show the organised events under their
// Host, switchable with ?variant= on /sharing (A, B, C; "current" is today's
// section). The Host data is inline on purpose: the real registry comes with
// the implementation. Lives on prototype/sharing-hosts, never in main.
import { Photo } from "../../../components/ui/Photo";
import { Tape } from "../../../components/ui/Tape";
import type { Talk } from "../../../lib/content";
import { formatDayMonth, formatMonthYear } from "../../../lib/dates";
import { city, eventName } from "../../../lib/sharing";

interface Host {
  slug: string;
  name: string;
  role: string;
  from: number;
  to?: number;
  kind: "community" | "employer";
  status: "active" | "closed";
  lead: string;
  facts?: string[];
  link?: { label: string; href: string };
  pending?: string;
  photo?: { src: string; alt: string; caption: string };
}

const HOSTS: Host[] = [
  {
    slug: "verona-devs",
    name: "Verona Devs",
    role: "Co-founder",
    from: 2026,
    kind: "community",
    status: "active",
    lead: "A community for the developers of Verona, on Telegram: one place to meet the people who build software in the city.",
    link: { label: "Join on Telegram", href: "https://t.me/verona_devs" },
    pending: "First meetup in the works",
  },
  {
    slug: "schrodinger-hat",
    name: "Schrodinger Hat",
    role: "Co-founder",
    from: 2022,
    to: 2026,
    kind: "community",
    status: "closed",
    lead: "An open source non-profit, registered in Italy as an APS. Meetups wherever there was a room and a topic worth it, and open source taken into schools.",
    facts: ["100+ speakers hosted", "Events in schools"],
    photo: {
      src: "/images/osday-audience.webp",
      alt: "The Open Source Day audience in Florence",
      caption: "Open Source Day, Florence",
    },
  },
  {
    slug: "redcarbon",
    name: "RedCarbon",
    role: "Organiser",
    from: 2026,
    kind: "employer",
    status: "active",
    lead: "Events run for the company I work at, with a colleague.",
  },
];

function lifecycle(h: Host): string {
  if (h.kind === "employer") return `${h.role} · ${h.from}`;
  if (h.status === "active") return `${h.role} · since ${h.from}`;
  return `${h.role} · ${h.from} to ${h.to} · closed`;
}

function eventsOf(talks: Talk[], slug: string): Talk[] {
  return talks
    .filter((t) => t.organizer && t.host === slug)
    .sort((a, b) => b.date.localeCompare(a.date));
}

function label(t: Talk): string {
  return t.type === "Conference" ? eventName(t.event) : t.event;
}

function series(events: Talk[]) {
  const confs = events.filter((t) => t.type === "Conference");
  if (confs.length === 0) return null;
  const years = confs.map((t) => t.date.slice(0, 4)).sort();
  return {
    name: eventName(confs[0].event),
    line: `${confs.length} editions, ${years[0]} to ${years[years.length - 1]}, in ${city(confs[0].location)}. Free and sponsor-funded.`,
  };
}

function byYear(events: Talk[]) {
  const groups: { year: string; talks: Talk[] }[] = [];
  for (const t of events) {
    const y = t.date.slice(0, 4);
    const last = groups[groups.length - 1];
    if (last && last.year === y) last.talks.push(t);
    else groups.push({ year: y, talks: [t] });
  }
  return groups;
}

const inlineLink = "text-fg border-b border-fg no-underline hover:text-accent hover:border-accent";

function Side({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3.5">
      <Tape as="h2" tilt={2} size="lg">
        Organising
      </Tape>
      <p className="m-0 font-sans text-[15px] leading-[1.55] text-fg-subtle">{children}</p>
    </div>
  );
}

function When({ year, date }: { year: string | null; date: string }) {
  return (
    <span className="flex md:flex-col items-baseline md:items-start gap-x-2.5 gap-y-0.5">
      {year && (
        <span className="font-sans font-bold text-[22px] tracking-[-0.03em] text-fg">{year}</span>
      )}
      <span className="font-mono text-[13px] text-fg-subtle">{formatDayMonth(date)}</span>
    </span>
  );
}

function Shell({ side, children }: { side: string; children: React.ReactNode }) {
  return (
    <section
      id="organising"
      className="mt-16 md:mt-24 pt-10 border-t border-rule grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-8 lg:gap-14 scroll-mt-28"
    >
      <Side>{side}</Side>
      <div className="flex flex-col min-w-0">{children}</div>
    </section>
  );
}

const ROW = "grid grid-cols-1 md:grid-cols-[96px_minmax(0,1fr)_140px_150px] gap-x-6 gap-y-1";

function EventRows({ events }: { events: Talk[] }) {
  return (
    <div className="flex flex-col">
      {byYear(events).map((g) =>
        g.talks.map((t, i) => (
          <div key={t.slug} className={`${ROW} py-4 border-b border-border items-baseline`}>
            <When year={i === 0 ? g.year : null} date={t.date} />
            <span className="font-sans font-semibold text-[17px] md:text-[18px] leading-[1.3] tracking-[-0.015em] text-fg">
              {label(t)}
            </span>
            <span className="font-sans text-[15px] md:text-[16px] text-fg-muted">{t.type}</span>
            <span className="font-sans text-[15px] md:text-[16px] text-fg-muted">
              {city(t.location)}
            </span>
          </div>
        ))
      )}
    </div>
  );
}

function HostName({ host, size = "lg" }: { host: Host; size?: "lg" | "md" }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3
        className={`m-0 font-sans font-bold tracking-[-0.03em] text-fg ${size === "lg" ? "text-[28px] md:text-[32px]" : "text-[22px] md:text-[24px]"}`}
      >
        {host.name}
      </h3>
      <span className="font-mono text-[13px] text-fg-subtle">{lifecycle(host)}</span>
    </div>
  );
}

// ─── A · One block per Host ───────────────────────────────────────────────
// Every Host is a heading with its lifecycle line, a sentence, and its own
// ruled index. Employers fold into "Also organised" at the bottom.
export function VariantA({ talks }: { talks: Talk[] }) {
  const communities = HOSTS.filter((h) => h.kind === "community");
  const employers = HOSTS.filter((h) => h.kind === "employer");
  return (
    <Shell side="Under whose name each event ran, the current one first.">
      <div className="flex flex-col gap-16">
        {communities.map((h) => {
          const events = eventsOf(talks, h.slug);
          const s = series(events);
          return (
            <div key={h.slug} className="flex flex-col gap-6">
              <div
                className={`grid grid-cols-1 ${h.photo ? "md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : ""} gap-8 md:gap-10 items-start`}
              >
                <div className="flex flex-col gap-4">
                  <HostName host={h} />
                  <p className="m-0 font-sans text-[17px] md:text-[18px] leading-[1.6] text-fg-body max-w-[620px]">
                    {h.lead}
                  </p>
                  {s && (
                    <p className="m-0 font-sans text-[16px] leading-[1.55] text-fg-muted">
                      <span className="font-semibold text-fg">{s.name}</span>, its yearly
                      conference: {s.line}
                    </p>
                  )}
                  {h.facts && (
                    <p className="m-0 font-mono text-[13px] text-fg-subtle">
                      {h.facts.join(" · ")}
                    </p>
                  )}
                  {h.link && (
                    <a
                      href={h.link.href}
                      className={`self-start font-sans font-semibold text-[16px] ${inlineLink}`}
                    >
                      {h.link.label}
                    </a>
                  )}
                </div>
                {h.photo && (
                  <figure className="m-0 flex flex-col gap-2.5">
                    <div className="relative w-full aspect-[3/2]">
                      <Photo src={h.photo.src} alt={h.photo.alt} sizes="420px" />
                    </div>
                    <figcaption className="font-mono text-[13px] text-fg-subtle">
                      {h.photo.caption}
                    </figcaption>
                  </figure>
                )}
              </div>
              {events.length > 0 ? (
                <div>
                  <div
                    className={`hidden md:grid ${ROW} pb-3 border-b border-rule font-mono text-[13px] text-fg-subtle`}
                  >
                    <span>When</span>
                    <span>Event</span>
                    <span>Kind</span>
                    <span>Where</span>
                  </div>
                  <EventRows events={events} />
                </div>
              ) : (
                h.pending && (
                  <div className={`${ROW} py-4 border-y border-border items-baseline`}>
                    <span className="font-mono text-[13px] text-fg">upcoming</span>
                    <span className="font-sans font-semibold text-[17px] text-fg">{h.pending}</span>
                    <span className="font-sans text-[16px] text-fg-muted">Meetup</span>
                    <span className="font-sans text-[16px] text-fg-muted">Verona</span>
                  </div>
                )
              )}
            </div>
          );
        })}
        {employers.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="m-0 font-mono font-normal text-[13px] text-fg-subtle">Also organised</h3>
            {employers.map((h) =>
              eventsOf(talks, h.slug).map((t) => (
                <div key={t.slug} className={`${ROW} py-4 border-y border-border items-baseline`}>
                  <When year={t.date.slice(0, 4)} date={t.date} />
                  <span className="flex flex-col gap-0.5">
                    <span className="font-sans font-semibold text-[17px] md:text-[18px] text-fg">
                      {label(t)}
                    </span>
                    <span className="font-sans text-[15px] text-fg-subtle">
                      For {h.name}, with a colleague
                    </span>
                  </span>
                  <span className="font-sans text-[16px] text-fg-muted">{t.type}</span>
                  <span className="font-sans text-[16px] text-fg-muted">{city(t.location)}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </Shell>
  );
}

// ─── B · Host index on top, one chronological list ────────────────────────
// The Hosts are a short legend you can jump from; the events stay one list,
// like On stage, with the Host as a column.
export function VariantB({ talks }: { talks: Talk[] }) {
  const all = talks.filter((t) => t.organizer).sort((a, b) => b.date.localeCompare(a.date));
  const hostName = (slug?: string) => HOSTS.find((h) => h.slug === slug)?.name ?? "";
  const COLS = "grid grid-cols-1 md:grid-cols-[96px_minmax(0,1fr)_180px_130px] gap-x-6 gap-y-1";
  const next = HOSTS.find((h) => h.pending);
  return (
    <Shell side="Every event I organised, and the Host it ran for.">
      <ul className="m-0 p-0 list-none grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pb-10">
        {HOSTS.map((h) => {
          const n = eventsOf(talks, h.slug).length;
          return (
            <li
              key={h.slug}
              className={`flex flex-col gap-2 pt-4 border-t-2 ${h.status === "active" && h.kind === "community" ? "border-fg" : "border-rule"}`}
            >
              <span className="font-sans font-bold text-[22px] md:text-[24px] tracking-[-0.025em] text-fg">
                {h.name}
              </span>
              <span className="font-mono text-[13px] text-fg-subtle">{lifecycle(h)}</span>
              <span className="font-sans text-[15px] leading-[1.5] text-fg-muted">{h.lead}</span>
              <span className="font-sans text-[15px] text-fg">
                {n > 0 ? `${n} ${n === 1 ? "event" : "events"}` : h.pending}
                {h.link && (
                  <>
                    {" · "}
                    <a href={h.link.href} className={inlineLink}>
                      {h.link.label}
                    </a>
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <div
        className={`hidden md:grid ${COLS} pb-3 border-b border-rule font-mono text-[13px] text-fg-subtle`}
      >
        <span>When</span>
        <span>Event</span>
        <span>Host</span>
        <span>Where</span>
      </div>
      {next && (
        <div className={`${COLS} py-4 border-b border-border items-baseline`}>
          <span className="font-mono text-[13px] text-fg">next</span>
          <span className="font-sans font-semibold text-[17px] md:text-[18px] text-fg">
            {next.pending}
          </span>
          <span className="font-sans text-[16px] text-fg-muted">{next.name}</span>
          <span className="font-sans text-[16px] text-fg-muted">Verona</span>
        </div>
      )}
      {byYear(all).map((g) =>
        g.talks.map((t, i) => (
          <div key={t.slug} className={`${COLS} py-4 border-b border-border items-baseline`}>
            <When year={i === 0 ? g.year : null} date={t.date} />
            <span className="flex flex-col gap-0.5">
              <span className="font-sans font-semibold text-[17px] md:text-[18px] leading-[1.3] tracking-[-0.015em] text-fg">
                {label(t)}
              </span>
              <span className="font-sans text-[15px] text-fg-subtle">{t.type}</span>
            </span>
            <span className="font-sans text-[16px] text-fg-muted">{hostName(t.host)}</span>
            <span className="font-sans text-[16px] text-fg-muted">{city(t.location)}</span>
          </div>
        ))
      )}
    </Shell>
  );
}

// ─── C · Now and before ───────────────────────────────────────────────────
// The active Host is the lead, written to be joined; the closed one is a
// finished record told in numbers and a compact list, not a table.
export function VariantC({ talks }: { talks: Talk[] }) {
  const now = HOSTS.filter((h) => h.kind === "community" && h.status === "active");
  const before = HOSTS.filter((h) => h.kind === "community" && h.status === "closed");
  const employers = HOSTS.filter((h) => h.kind === "employer");
  return (
    <Shell side="What I run now, and what I ran before.">
      <div className="flex flex-col gap-14">
        {now.map((h) => (
          <div
            key={h.slug}
            className="bg-surface border border-border p-6 md:p-8 flex flex-col gap-4"
          >
            <span className="font-mono text-[13px] text-fg-subtle">Now</span>
            <h3 className="m-0 font-sans font-bold text-[36px] md:text-[44px] leading-none tracking-[-0.04em] text-fg">
              {h.name}
            </h3>
            <span className="font-mono text-[13px] text-fg-subtle">{lifecycle(h)}</span>
            <p className="m-0 font-sans text-[18px] leading-[1.6] text-fg-body max-w-[620px]">
              {h.lead}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              {h.link && (
                <a
                  href={h.link.href}
                  className="border border-fg px-4 py-2.5 font-sans font-semibold text-[16px] text-fg no-underline hover:text-accent hover:border-accent"
                >
                  {h.link.label}
                </a>
              )}
              {h.pending && (
                <span className="font-sans text-[16px] text-fg-muted">{h.pending}.</span>
              )}
            </div>
          </div>
        ))}

        {before.map((h) => {
          const events = eventsOf(talks, h.slug);
          const s = series(events);
          const meetups = events.filter((t) => t.type === "Meetup");
          const cities = [...new Set(events.map((t) => city(t.location)))];
          const numbers = [
            {
              value: s ? events.filter((t) => t.type === "Conference").length : 0,
              label: `${s?.name ?? ""} editions`,
            },
            { value: meetups.length, label: "meetups" },
            { value: cities.length, label: "cities" },
            { value: "100+", label: "speakers hosted" },
          ];
          return (
            <div key={h.slug} className="flex flex-col gap-6">
              <span className="font-mono text-[13px] text-fg-subtle">Before</span>
              <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8 md:gap-10 items-start">
                <div className="flex flex-col gap-4">
                  <HostName host={h} />
                  <p className="m-0 font-sans text-[17px] leading-[1.6] text-fg-body">{h.lead}</p>
                  {s && (
                    <p className="m-0 font-sans text-[16px] leading-[1.55] text-fg-muted">
                      <span className="font-semibold text-fg">{s.name}</span>: {s.line}
                    </p>
                  )}
                </div>
                {h.photo && (
                  <figure className="m-0 flex flex-col gap-2.5">
                    <div className="relative w-full aspect-[3/2]">
                      <Photo src={h.photo.src} alt={h.photo.alt} sizes="420px" />
                    </div>
                    <figcaption className="font-mono text-[13px] text-fg-subtle">
                      {h.photo.caption}
                    </figcaption>
                  </figure>
                )}
              </div>
              <dl className="m-0 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 border-t border-rule pt-5">
                {numbers.map((n) => (
                  <div key={n.label} className="flex flex-col-reverse justify-end gap-0.5">
                    <dt className="font-mono text-[13px] text-fg-subtle">{n.label}</dt>
                    <dd className="m-0 font-sans font-bold text-[36px] leading-none tracking-[-0.04em] text-fg">
                      {n.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className="m-0 p-0 list-none flex flex-col">
                {byYear(events).map((g) => (
                  <li
                    key={g.year}
                    className="grid grid-cols-[64px_minmax(0,1fr)] gap-x-6 py-3 border-t border-border items-baseline"
                  >
                    <span className="font-sans font-bold text-[18px] tracking-[-0.03em] text-fg">
                      {g.year}
                    </span>
                    <span className="font-sans text-[16px] leading-[1.6] text-fg-muted">
                      {g.talks.map((t, i) => (
                        <span key={t.slug}>
                          {i > 0 && " · "}
                          <span className="text-fg">{label(t)}</span>, {city(t.location)}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        {employers.map((h) =>
          eventsOf(talks, h.slug).map((t) => (
            <p
              key={t.slug}
              className="m-0 font-sans text-[15px] text-fg-subtle border-t border-border pt-4"
            >
              Also organised: <span className="text-fg">{label(t)}</span> for {h.name}, with a
              colleague, {city(t.location)}, {formatMonthYear(t.date)}.
            </p>
          ))
        )}
      </div>
    </Shell>
  );
}

// ─── D · Host legend + one compact list ───────────────────────────────────
// Organising backs up On stage, so it stays short: the community Hosts in two
// lines, then every event in one dense list with its Host as a label. A new
// Host is one more legend line; a new event is one more row.
export function VariantD({ talks }: { talks: Talk[] }) {
  const communities = HOSTS.filter((h) => h.kind === "community");
  const all = talks.filter((t) => t.organizer).sort((a, b) => b.date.localeCompare(a.date));
  const hostName = (slug?: string) => HOSTS.find((h) => h.slug === slug)?.name ?? "";
  const COLS =
    "grid grid-cols-[56px_minmax(0,1fr)] md:grid-cols-[72px_64px_minmax(0,1fr)_120px_150px] gap-x-5 gap-y-0.5";
  const next = HOSTS.find((h) => h.pending);
  return (
    <Shell side="I don't only talk: I help run the rooms where others can too.">
      <ul className="m-0 p-0 list-none flex flex-col">
        {communities.map((h) => {
          const s = series(eventsOf(talks, h.slug));
          return (
            <li
              key={h.slug}
              className="grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-x-6 gap-y-1 py-4 border-b border-border items-baseline"
            >
              <span className="flex flex-col gap-0.5">
                <span className="font-sans font-bold text-[20px] tracking-[-0.02em] text-fg">
                  {h.name}
                </span>
                <span className="font-mono text-[13px] text-fg-subtle">{lifecycle(h)}</span>
              </span>
              <span className="font-sans text-[15px] leading-[1.55] text-fg-muted">
                {h.lead}
                {s && (
                  <>
                    {" "}
                    <span className="text-fg">{s.name}</span>: {s.line}
                  </>
                )}
                {h.link && (
                  <>
                    {" "}
                    <a href={h.link.href} className={inlineLink}>
                      {h.link.label}
                    </a>
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ul>

      <div
        className={`hidden md:grid ${COLS} mt-10 pb-2.5 border-b border-rule font-mono text-[13px] text-fg-subtle`}
      >
        <span />
        <span>When</span>
        <span>Event</span>
        <span>Where</span>
        <span>Host</span>
      </div>
      {next && (
        <div className={`${COLS} py-2.5 border-b border-border items-baseline mt-6 md:mt-0`}>
          <span className="font-mono text-[13px] text-fg">next</span>
          <span className="hidden md:block" />
          <span className="font-sans font-semibold text-[16px] text-fg">{next.pending}</span>
          <span className="col-start-2 md:col-start-auto font-sans text-[15px] text-fg-muted">
            Verona
          </span>
          <span className="col-start-2 md:col-start-auto font-mono text-[13px] text-fg-subtle">
            {next.name}
          </span>
        </div>
      )}
      {byYear(all).map((g) =>
        g.talks.map((t, i) => (
          <div key={t.slug} className={`${COLS} py-2.5 border-b border-border items-baseline`}>
            <span className="font-sans font-bold text-[17px] tracking-[-0.02em] text-fg">
              {i === 0 ? g.year : ""}
            </span>
            <span className="hidden md:block font-mono text-[13px] text-fg-subtle">
              {formatDayMonth(t.date)}
            </span>
            <span className="font-sans text-[16px] leading-[1.35] text-fg">
              <span className="font-semibold">{label(t)}</span>
              <span className="text-fg-subtle"> · {t.type}</span>
            </span>
            <span className="col-start-2 md:col-start-auto font-sans text-[15px] text-fg-muted">
              {city(t.location)}
            </span>
            <span className="col-start-2 md:col-start-auto font-mono text-[13px] text-fg-subtle">
              {hostName(t.host)}
            </span>
          </div>
        ))
      )}
    </Shell>
  );
}

export const PROTOTYPE_VARIANTS = [
  { key: "current", name: "today's page" },
  { key: "A", name: "one block per Host" },
  { key: "B", name: "Host index + one list" },
  { key: "C", name: "now and before" },
  { key: "D", name: "Host legend + compact list" },
];
