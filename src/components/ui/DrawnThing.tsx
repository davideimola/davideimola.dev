"use client";

// A small object next to a name: it draws itself the first time it scrolls into
// view (draw.css) and then stays still. Decorative, so hidden from assistive
// technology. Inside a `group` link it turns red with the name under the pointer.
import type { Drawing } from "@davideimola/brand/objects";
import { useEffect, useRef, useState } from "react";

const FILL = { paper: "fill-bg", ink: "fill-fg", red: "fill-accent" };

interface DrawnThingProps {
  drawing: Drawing;
  /** The box the drawing was made in; one number for a square. */
  size: number | { width: number; height: number };
  className?: string;
}

export function DrawnThing({ drawing, size, className = "" }: DrawnThingProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setDrawn(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox={
        typeof size === "number" ? `0 0 ${size} ${size}` : `0 0 ${size.width} ${size.height}`
      }
      data-drawn={drawn ? "" : undefined}
      className={`draw block overflow-visible ${className}`}
    >
      {drawing.fills.map((f) => (
        <path
          key={f.d}
          d={f.d}
          data-fill=""
          className={`${FILL[f.tone]} ${f.tone === "ink" ? "group-[a]:group-hover:fill-accent" : ""}`}
        />
      ))}
      {drawing.strokes.map((l) => (
        <path
          key={l.d}
          d={l.d}
          pathLength={1}
          data-draw=""
          className="fill-none stroke-fg group-[a]:group-hover:stroke-accent"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
