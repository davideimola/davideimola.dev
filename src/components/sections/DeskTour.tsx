"use client";

// The desk stays beside you while you read what is on it. It draws itself once
// (draw.css); then the thing whose row crosses the middle of the screen, or the
// one under the pointer, is painted red, and its name with it. The list says everything by itself: the
// drawing only adds a shortcut for the pointer, so it is one image to assistive
// technology.
import { useEffect, useRef, useState } from "react";
import type { DeskPart, DeskThing } from "../../drawings/desk";
import type { Hardware } from "../../lib/uses";
import { Tape } from "../ui/Tape";

// As in desk.ts, restated so this file does not pull three.js in.
const VIEW_BOX = "0 0 720 416";
const FILL = { paper: "fill-bg", ink: "fill-fg", red: "fill-accent" };

interface DeskTourProps {
  /** Back to front, as drawDesk gives them. */
  parts: DeskPart[];
  items: Hardware[];
}

export function DeskTour({ parts, items }: DeskTourProps) {
  const list = useRef<HTMLUListElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [read, setRead] = useState<DeskThing | null>(null);
  const [pointed, setPointed] = useState<DeskThing | null>(null);
  // Clicked at the top of the page, where a thing's row may already be in view.
  const clicked = useRef<DeskThing | null>(null);
  const on = pointed ?? read;

  useEffect(() => {
    setDrawn(true);
    const look = () => {
      const el = list.current;
      if (!el) return;
      const middle = window.innerHeight / 2;
      // Nothing is red until the reader sets off, nor once the list is behind.
      const away = window.scrollY > 40;
      if (away) clicked.current = null;
      let now = clicked.current;
      if (away && el.getBoundingClientRect().bottom > middle)
        for (const row of el.querySelectorAll<HTMLElement>("[data-thing]"))
          if (row.getBoundingClientRect().top < middle) now = row.dataset.thing as DeskThing;
      setRead(now);
    };
    look();
    window.addEventListener("scroll", look, { passive: true });
    window.addEventListener("resize", look);
    return () => {
      window.removeEventListener("scroll", look);
      window.removeEventListener("resize", look);
    };
  }, []);

  const goTo = (thing: DeskThing) => {
    clicked.current = thing;
    setRead(thing);
    list.current?.querySelector(`[data-thing="${thing}"]`)?.scrollIntoView({
      block: "center",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <section className="mt-8 lg:mt-10 lg:pt-8 lg:border-t border-rule grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-x-14">
      <div className="[@media(min-height:640px)]:sticky top-16 lg:top-[calc(50vh-150px)] self-start z-10 bg-bg py-4 lg:py-0 border-b border-rule lg:border-0 print:static">
        <svg
          viewBox={VIEW_BOX}
          role="img"
          aria-label="My desk, drawn: two monitors, one of them upright, with the laptop closed under them, a microphone on a boom arm, a split keyboard, a chair beside it"
          data-drawn={drawn ? "" : undefined}
          className="draw block w-full max-w-[560px] lg:max-w-none mx-auto h-auto overflow-visible"
        >
          {/* The red goes under all the ink, so what stands in front stays in front. */}
          {parts
            .find((p) => p.thing === on)
            ?.red.map((f) => (
              <path key={f.d} d={f.d} className={FILL[f.tone]} />
            ))}
          {parts.map(({ thing, drawing }) => (
            <g key={thing}>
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
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </g>
          ))}
          {parts.map(({ thing, red }) => (
            // biome-ignore lint/a11y/noStaticElementInteractions: a pointer shortcut to a row the list already offers
            <g
              key={thing}
              data-part={thing}
              className="cursor-pointer"
              onPointerEnter={(e) => e.pointerType === "mouse" && setPointed(thing)}
              onPointerLeave={() => setPointed(null)}
              onClick={() => goTo(thing)}
            >
              {red
                .filter((f) => f.tone !== "paper")
                .map((f) => (
                  <path key={f.d} d={f.d} fill="transparent" stroke="transparent" strokeWidth={6} />
                ))}
            </g>
          ))}
        </svg>
      </div>

      <div className="pt-8 lg:pt-0">
        <Tape as="h2" tilt={1}>
          On the desk
        </Tape>
        <ul ref={list} className="m-0 mt-5 p-0 list-none border-t border-rule">
          {items.map((item) => (
            <li
              key={item.name}
              data-thing={item.thing}
              onPointerEnter={(e) => e.pointerType === "mouse" && setPointed(item.thing)}
              onPointerLeave={() => setPointed(null)}
              className="flex flex-col gap-0.5 py-3.5 border-b border-border"
            >
              <span
                className={`font-sans font-semibold text-[17px] leading-[1.3] transition-colors duration-150 ${
                  on === item.thing ? "text-accent" : "text-fg"
                }`}
              >
                {item.name}
              </span>
              <span className="font-sans text-[15px] leading-[1.5] text-fg-muted">
                {item.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
