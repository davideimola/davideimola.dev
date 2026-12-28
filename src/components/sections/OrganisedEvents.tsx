"use client";

// The map draws itself (OrganisedMap); each city is
// a button that filters the table of organised events under it. On a phone
// the communities go above the map, so the table stays right under the finger.
import { Fragment, type ReactNode, useState } from "react";
import { MAP_VIEW_BOX, type MapCity } from "../../lib/organised-map";
import { DisclosureRow } from "../ui/DisclosureRow";
import { OrganisedMap } from "../ui/OrganisedMap";

export interface EventRow {
  id: string;
  /** "next" for an event still to come. */
  year: string;
  day: string;
  title: string;
  type?: string;
  city: string;
  host: string;
}

const COLS =
  "grid grid-cols-[56px_minmax(0,1fr)] md:grid-cols-[56px_64px_minmax(0,1fr)_120px_150px] gap-x-5 gap-y-0.5";
const [left, top, width, height] = MAP_VIEW_BOX.split(" ").map(Number);
const countOf = (n: number) => `${n} ${n === 1 ? "event" : "events"}`;

function Rows({ rows }: { rows: EventRow[] }) {
  return rows.map((e, i) => (
    <div
      key={e.id}
      id={e.id}
      className={`scroll-mt-28 ${COLS} py-2.5 border-b border-border items-baseline`}
    >
      {e.year === "next" ? (
        <span className="font-mono text-[13px] text-fg">next</span>
      ) : (
        <span className="font-sans font-bold text-[17px] tracking-[-0.02em] text-fg">
          {e.year === rows[i - 1]?.year ? "" : e.year}
        </span>
      )}
      <span className="hidden md:block font-mono text-[13px] text-fg-subtle">{e.day}</span>
      <span className="font-sans text-[16px] leading-[1.35] text-fg">
        <span className="font-semibold">{e.title}</span>
        {e.type && <span className="text-fg-subtle"> · {e.type}</span>}
      </span>
      <span className="hidden md:block font-sans text-[15px] text-fg-muted">{e.city}</span>
      <span className="hidden md:block font-mono text-[13px] text-fg-subtle">{e.host}</span>
      <span className="md:hidden col-start-2 font-sans text-[14px] text-fg-subtle">
        {e.day} · {e.city} · {e.host}
      </span>
    </div>
  ));
}

export function OrganisedEvents({
  cities,
  recent,
  earlier,
  earlierDetail,
  children,
}: {
  cities: MapCity[];
  recent: EventRow[];
  earlier: EventRow[];
  earlierDetail: string;
  children: ReactNode;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const shown = [...recent, ...earlier].filter((e) => !picked || e.city === picked);
  const next = shown.filter((e) => e.year === "next").length;

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
        <div className="w-full max-w-[440px] order-last lg:order-none">
          <div className="relative">
            <OrganisedMap cities={cities} className="w-full" />
            {cities.map((c) => {
              const at = {
                left: `${((c.x - left) / width) * 100}%`,
                top: `${((c.y - top) / height) * 100}%`,
                width: `${((c.r * 2 + 10) / width) * 100}%`,
              };
              return (
                <Fragment key={c.name}>
                  <button
                    type="button"
                    aria-pressed={c.name === picked}
                    aria-label={`${c.name}, ${countOf(c.count)} organised`}
                    onClick={() => setPicked(c.name === picked ? null : c.name)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 min-w-11 min-h-11 aspect-square rounded-full cursor-pointer [&:hover+span]:outline-1 [&:hover+span]:outline-rule"
                    style={at}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute -translate-x-1/2 -translate-y-1/2 aspect-square rounded-full border-2 pointer-events-none transition-colors duration-150 ${c.name === picked ? "border-fg" : "border-transparent"}`}
                    style={at}
                  />
                </Fragment>
              );
            })}
          </div>
        </div>
        {children}
      </div>

      {/* Always there, so picking a city moves nothing */}
      <div className="mt-6 lg:mt-10 min-h-11 flex items-center justify-between gap-4">
        <p aria-live="polite" className="m-0 font-mono text-[13px] text-fg-subtle">
          {picked ? (
            <>
              <span className="font-semibold text-fg">{picked}</span>:{" "}
              {countOf(shown.length - next)}
              {next > 0 && `, ${next} coming`}
            </>
          ) : (
            "Pick a city on the map to filter the list."
          )}
        </p>
        {picked && (
          <button
            type="button"
            onClick={() => setPicked(null)}
            className="min-h-11 shrink-0 font-mono text-[13px] text-fg underline underline-offset-4 cursor-pointer hover:text-accent"
          >
            Show all cities
          </button>
        )}
      </div>
      <div
        className={`hidden md:grid ${COLS} mt-2 pb-2.5 border-b border-rule font-mono text-[13px] text-fg-subtle`}
      >
        <span>When</span>
        <span />
        <span>Event</span>
        <span>Where</span>
        <span>Host</span>
      </div>
      <div className="border-t md:border-t-0 border-rule">
        <Rows rows={picked ? shown : recent} />
      </div>
      {!picked && earlier.length > 0 && (
        <DisclosureRow label="Earlier years" detail={earlierDetail}>
          <Rows rows={earlier} />
        </DisclosureRow>
      )}
    </>
  );
}
