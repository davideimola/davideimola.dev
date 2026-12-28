"use client";

// Things on a shelf: a drawing you can pick up. It draws itself like any cover
// (draw.css) the first time it scrolls into view; then three.js loads behind it
// and the same things, in the same place, can be turned. Without WebGL or
// JavaScript the drawing stays. The shelves are the page's own rules, the names
// are real buttons. Hover lifts a thing, a click turns it round, paints it red
// and says what it is, a drag turns it by hand.
import type { Drawing } from "@davideimola/brand/objects";
import { useEffect, useRef, useState } from "react";
import type { ShelfStage } from "../../drawings/shelf-stage";
import type { ThingName } from "../../drawings/things";

// As in shelf-layout.ts, restated so this file does not pull three.js in.
const COLS = 3;
const SLOT = 118;
const ROW = 142;
const FOOT = 34;
const DRAWN = 1700; // draw.css, the red detail included

export interface ShelfItem {
  thing: ThingName;
  label: string;
  title: string;
  text: string;
  drawing: Drawing;
}

const FILL = { paper: "fill-bg", ink: "fill-fg", red: "fill-accent" };
const STROKE = { paper: "stroke-bg", ink: "stroke-fg", red: "stroke-accent" };

export function ObjectShelf({ items }: { items: ShelfItem[] }) {
  const host = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [drawn, setDrawn] = useState(false);
  const [live, setLive] = useState(false);
  const api = useRef<ShelfStage | null>(null);
  const rows = Math.ceil(items.length / COLS);
  const names = items.map((i) => i.thing).join();

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let gone = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setDrawn(true);
        const done = new Promise((ok) => setTimeout(ok, DRAWN));
        Promise.all([import("../../drawings/shelf-stage"), done]).then(([{ startShelf }]) => {
          if (gone) return;
          api.current = startShelf(el, names.split(",") as ThingName[], () => setLive(true));
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => {
      gone = true;
      observer.disconnect();
      api.current?.dispose();
      api.current = null;
      setLive(false);
    };
  }, [names]);

  useEffect(() => {
    if (live) api.current?.pick(picked);
  }, [live, picked]);

  const grab = useRef<{ i: number; x: number; y: number; moved: number } | null>(null);

  return (
    <div className="flex flex-col gap-3 w-full max-w-[520px]">
      <div
        ref={host}
        className="relative w-full"
        style={{ aspectRatio: `${COLS * SLOT} / ${rows * ROW}` }}
      >
        {Array.from({ length: rows }, (_, r) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed shelves
            key={r}
            aria-hidden="true"
            className="absolute inset-x-0 h-px bg-rule"
            style={{ top: `${(((r + 1) * ROW - FOOT) / (rows * ROW)) * 100}%` }}
          />
        ))}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${COLS * SLOT} ${rows * ROW}`}
          data-drawn={drawn ? "" : undefined}
          className={`draw absolute inset-0 w-full h-full overflow-visible pointer-events-none ${live ? "invisible" : ""}`}
        >
          {items.map((item, i) => (
            <g key={item.thing}>
              {item.drawing.fills.map((f) => (
                <path key={f.d} d={f.d} data-fill="" className={FILL[f.tone]} />
              ))}
              {item.drawing.strokes.map((l) => (
                <path
                  key={l.d}
                  d={l.d}
                  pathLength={1}
                  data-draw=""
                  className={`fill-none ${picked === i ? STROKE.red : STROKE[l.tone]}`}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </g>
          ))}
        </svg>
        {items.map((item, i) => (
          <button
            key={item.thing}
            type="button"
            aria-pressed={picked === i}
            className="group absolute z-10 flex items-end justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none"
            style={{
              left: `${((i % COLS) / COLS) * 100}%`,
              top: `${(Math.floor(i / COLS) / rows) * 100}%`,
              width: `${100 / COLS}%`,
              height: `${100 / rows}%`,
            }}
            onPointerEnter={(e) => e.pointerType === "mouse" && api.current?.hover(i)}
            onPointerLeave={() => api.current?.hover(null)}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              grab.current = { i, x: e.clientX, y: e.clientY, moved: 0 };
            }}
            onPointerMove={(e) => {
              const g = grab.current;
              if (!g) return;
              const dx = e.clientX - g.x;
              const dy = e.clientY - g.y;
              g.moved += Math.abs(dx) + Math.abs(dy);
              g.x = e.clientX;
              g.y = e.clientY;
              if (g.moved > 5) api.current?.drag(i, dx, dy);
            }}
            onLostPointerCapture={() => api.current?.drop()}
            onClick={() => {
              const dragged = (grab.current?.moved ?? 0) > 5;
              grab.current = null;
              setPicked(i);
              if (!dragged) api.current?.spin(i);
            }}
          >
            <span className="pb-1 font-mono text-[12px] sm:text-[13px] text-fg-subtle group-hover:text-fg group-aria-pressed:text-fg group-aria-pressed:underline underline-offset-4">
              {item.label}
            </span>
          </button>
        ))}
      </div>
      {/* Every text shares one cell, so the tallest sets the height and nothing jumps */}
      <div aria-live="polite" className="grid font-sans text-[16px] leading-[1.5] text-fg-muted">
        <p className={`m-0 [grid-area:1/1] ${picked === null ? "" : "invisible"}`}>
          Pick something up: click it, or drag to turn it.
        </p>
        {items.map((item, i) => (
          <p key={item.thing} className={`m-0 [grid-area:1/1] ${picked === i ? "" : "invisible"}`}>
            <span className="font-bold text-fg">{item.title}.</span> {item.text}
          </p>
        ))}
      </div>
    </div>
  );
}
