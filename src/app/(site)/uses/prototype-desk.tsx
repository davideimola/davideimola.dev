"use client";

// PROTOTYPE: A (the desk is the page) and B (walk round the desk).
import type { Drawing } from "@davideimola/brand/objects";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Marker } from "../../../components/ui/Marker";
import { Tape } from "../../../components/ui/Tape";
import type { DeskPart, DeskThing } from "../../../drawings/desk";
import { type Group, HARDWARE, type Item, SOFTWARE } from "./prototype-data";

const W = 720;
const H = 416;
const FILL = { paper: "fill-bg", ink: "fill-fg", red: "fill-accent" };

interface Props {
  parts: DeskPart[];
  updated: string;
  stack: ReactNode;
}

export function Ink({ drawing, width = 2 }: { drawing: Drawing; width?: number }) {
  return (
    <>
      {drawing.fills.map((f) => (
        <path key={f.d} d={f.d} data-fill="" className={FILL[f.tone]} />
      ))}
      {drawing.strokes.map((l) => (
        <path
          key={l.d}
          d={l.d}
          pathLength={1}
          data-draw=""
          className="fill-none stroke-fg"
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </>
  );
}

function Desk({
  parts,
  on,
  onEnter,
  onPick,
}: {
  parts: DeskPart[];
  on: DeskThing | null;
  onEnter?: (t: DeskThing | null) => void;
  onPick?: (t: DeskThing) => void;
}) {
  const [drawn, setDrawn] = useState(false);
  useEffect(() => setDrawn(true), []);
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="My desk: a laptop, two monitors, a split keyboard, a vertical mouse, a microphone, headphones, a tablet, a notebook and a chair"
      data-drawn={drawn ? "" : undefined}
      className="draw block w-full h-auto overflow-visible"
    >
      {/* The red one goes under all the ink, so what stands in front stays in front. */}
      {parts
        .find((p) => p.thing === on)
        ?.red.map((f) => (
          <path key={f.d} d={f.d} className={FILL[f.tone]} />
        ))}
      {parts.map((p) => (
        <Ink key={p.thing} drawing={p.drawing} />
      ))}
      {onPick &&
        parts.map((p) => (
          // biome-ignore lint/a11y/noStaticElementInteractions: prototype, the list has the real buttons
          <g
            key={p.thing}
            className="cursor-pointer"
            onPointerEnter={(e) => e.pointerType === "mouse" && onEnter?.(p.thing)}
            onPointerLeave={() => onEnter?.(null)}
            onClick={() => onPick(p.thing)}
          >
            {p.red
              .filter((f) => f.tone !== "paper")
              .map((f) => (
                <path key={f.d} d={f.d} fill="transparent" stroke="transparent" strokeWidth={6} />
              ))}
          </g>
        ))}
    </svg>
  );
}

const Title = () => (
  <h1 className="m-0 font-sans font-bold text-fg text-[42px] sm:text-[56px] lg:text-[72px] leading-[0.98] tracking-[-0.045em]">
    What's on the <Marker>desk.</Marker>
  </h1>
);

const Href = ({ href }: { href: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="font-mono text-[12px] text-fg-subtle underline underline-offset-2 hover:text-accent break-all"
  >
    {href.replace(/^https:\/\//, "")}
  </a>
);

const hardware = HARDWARE.flatMap((g) => g.items);

export function VariantA({ parts, updated, stack }: Props) {
  const [picked, setPicked] = useState<DeskThing | null>(null);
  const [over, setOver] = useState<DeskThing | null>(null);
  const on = over ?? picked;
  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10">
      <header className="flex flex-col gap-5">
        <Tape tilt={0}>Uses</Tape>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <Title />
          <p className="m-0 font-mono text-[14px] text-fg-subtle">Updated {updated}</p>
        </div>
      </header>

      <div className="mt-8 md:mt-10">
        <Desk parts={parts} on={on} onEnter={setOver} onPick={setPicked} />
        <div className="mt-5 pt-4 border-t border-rule grid font-sans text-[17px] md:text-[20px] leading-[1.5] text-fg-muted">
          <p className={`m-0 [grid-area:1/1] ${on ? "invisible" : ""}`}>
            Hardware, software, and tools I use daily to build and think. Point at something to see
            what it is.
          </p>
          {hardware.map((item) => (
            <p
              key={item.name}
              className={`m-0 [grid-area:1/1] ${on === item.thing ? "" : "invisible"}`}
            >
              <span className="font-bold text-fg">{item.name}.</span> {item.description}
            </p>
          ))}
        </div>
      </div>

      <section className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16">
        <div>
          <Tape as="h2" tilt={1}>
            On the desk
          </Tape>
          <ul className="m-0 mt-5 p-0 list-none border-t border-rule">
            {hardware.map((item) => (
              <li key={item.name} className="border-b border-border">
                <button
                  type="button"
                  aria-pressed={picked === item.thing}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setOver(item.thing ?? null)}
                  onPointerLeave={() => setOver(null)}
                  onFocus={() => setPicked(item.thing ?? null)}
                  onClick={() => setPicked(item.thing ?? null)}
                  className={`w-full text-left py-2.5 font-sans text-[16px] cursor-pointer text-fg ${
                    on === item.thing ? "font-bold" : "font-medium"
                  }`}
                >
                  {item.name}
                  <span className="block font-normal text-[14px] leading-[1.5] text-fg-muted">
                    {item.description}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Tape as="h2" tilt={2}>
            On the screens
          </Tape>
          <ul className="m-0 mt-5 p-0 list-none border-t border-rule">
            {SOFTWARE.flatMap((g) => g.items).map((item) => (
              <li
                key={item.name}
                className="grid grid-cols-1 sm:grid-cols-[150px_minmax(0,1fr)] gap-x-6 gap-y-1 py-3.5 border-b border-border"
              >
                <span className="font-sans font-semibold text-[16px] text-fg">{item.name}</span>
                <span className="flex flex-col gap-1 font-sans text-[15px] leading-[1.5] text-fg-muted">
                  {item.description}
                  {item.href && <Href href={item.href} />}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {stack}
    </div>
  );
}

// The software runs on the laptop, so that is what stays red while it is read.
const STOPS: { tape: string; groups: Group[] }[] = [
  { tape: "Hardware", groups: HARDWARE },
  { tape: "Software", groups: SOFTWARE },
];
const thingOf = (item: Item): DeskThing => item.thing ?? "laptop";

export function VariantB({ parts, updated, stack }: Props) {
  const [on, setOn] = useState<DeskThing | null>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      const wide = matchMedia("(min-width: 1024px)").matches;
      const line = innerHeight * (wide ? 0.42 : 0.62);
      let now: DeskThing | null = null;
      for (const el of list.current?.querySelectorAll<HTMLElement>("[data-thing]") ?? [])
        if (el.getBoundingClientRect().top < line) now = el.dataset.thing as DeskThing;
      setOn(now);
    };
    read();
    addEventListener("scroll", read, { passive: true });
    return () => removeEventListener("scroll", read);
  }, []);

  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10">
      <header className="flex flex-col gap-5">
        <Tape tilt={0}>Uses</Tape>
        <Title />
        <p className="m-0 font-sans text-[18px] sm:text-[20px] leading-[1.5] text-fg-muted">
          Hardware, software, and tools I use daily to build and think.
        </p>
        <p className="m-0 font-mono text-[14px] text-fg-subtle">Updated {updated}</p>
      </header>
      <div className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-x-14">
        <div className="sticky top-16 lg:top-[22vh] self-start z-10 bg-bg py-4 border-b border-rule lg:border-0">
          <Desk parts={parts} on={on} />
        </div>
        <div ref={list} className="flex flex-col lg:pb-[30vh]">
          {STOPS.map((stop, s) => (
            <section key={stop.tape} className="pt-10">
              <Tape as="h2" tilt={s ? 2 : 1}>
                {stop.tape}
              </Tape>
              {stop.groups.map((group) => (
                <div key={group.category} className="pt-8">
                  <p className="m-0 pb-2 font-mono text-[12px] text-fg-subtle border-b border-rule">
                    {group.category}
                  </p>
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      data-thing={thingOf(item)}
                      className="flex flex-col gap-1.5 py-6 border-b border-border"
                    >
                      <span className="font-sans font-bold text-[20px] leading-[1.2] tracking-[-0.02em] text-fg">
                        {item.name}
                      </span>
                      <span className="font-sans text-[16px] leading-[1.5] text-fg-muted">
                        {item.description}
                      </span>
                      {item.href && <Href href={item.href} />}
                    </div>
                  ))}
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
      {stack}
    </div>
  );
}

// D: B's desk that stays beside you, at A's touch, for as long as the hardware lasts.
export function VariantD({ parts, updated, stack }: Props) {
  const [read, setRead] = useState<DeskThing | null>(null);
  const [over, setOver] = useState<DeskThing | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const on = over ?? read;

  useEffect(() => {
    const look = () => {
      const line = innerHeight / 2;
      let now: DeskThing | null = null;
      // Nothing is red until the reader sets off, nor once the list is behind.
      if (scrollY > 40 && (list.current?.getBoundingClientRect().bottom ?? 0) > line)
        for (const el of list.current?.querySelectorAll<HTMLElement>("[data-thing]") ?? [])
          if (el.getBoundingClientRect().top < line) now = el.dataset.thing as DeskThing;
      setRead(now);
    };
    look();
    addEventListener("scroll", look, { passive: true });
    return () => removeEventListener("scroll", look);
  }, []);

  const goTo = (thing: DeskThing) =>
    list.current?.querySelector(`[data-thing="${thing}"]`)?.scrollIntoView({
      block: "center",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });

  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10">
      <header className="flex flex-col gap-5">
        <Tape tilt={0}>Uses</Tape>
        <Title />
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
          <p className="m-0 font-sans text-[18px] sm:text-[20px] leading-[1.5] text-fg-muted">
            Hardware, software, and tools I use daily to build and think.
          </p>
          <p className="m-0 font-mono text-[14px] text-fg-subtle">Updated {updated}</p>
        </div>
      </header>

      <section className="mt-8 lg:mt-10 lg:pt-8 lg:border-t border-rule grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-x-14">
        <div className="sticky top-16 lg:top-[calc(50vh-150px)] self-start z-10 bg-bg py-4 lg:py-0 border-b border-rule lg:border-0">
          <Desk parts={parts} on={on} onEnter={setOver} onPick={goTo} />
        </div>
        <div className="pt-8 lg:pt-0">
          <Tape as="h2" tilt={1}>
            On the desk
          </Tape>
          <div ref={list} className="mt-5 border-t border-rule">
            {hardware.map((item) => (
              <div
                key={item.name}
                data-thing={item.thing}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOver(item.thing ?? null)}
                onPointerLeave={() => setOver(null)}
                className="flex flex-col gap-0.5 py-3.5 border-b border-border"
              >
                <span
                  className={`font-sans font-semibold text-[17px] leading-[1.3] text-fg underline-offset-4 ${on === item.thing ? "underline" : ""}`}
                >
                  {item.name}
                </span>
                <span className="font-sans text-[15px] leading-[1.5] text-fg-muted">
                  {item.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-14 md:mt-20">
        <Tape as="h2" tilt={2}>
          On the screens
        </Tape>
        <div className="mt-5 border-t border-rule md:columns-2 gap-x-14">
          {SOFTWARE.flatMap((g) => g.items).map((item) => (
            <div
              key={item.name}
              className="break-inside-avoid flex flex-col gap-0.5 py-3.5 border-b border-border"
            >
              <span className="font-sans font-semibold text-[17px] leading-[1.3] text-fg">
                {item.name}
              </span>
              <span className="font-sans text-[15px] leading-[1.5] text-fg-muted">
                {item.description}
              </span>
              {item.href && <Href href={item.href} />}
            </div>
          ))}
        </div>
      </section>
      {stack}
    </div>
  );
}
