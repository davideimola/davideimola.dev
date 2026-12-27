"use client";

import { useEffect, useRef } from "react";
import { MAP_OUTLINE, MAP_TEXT, MAP_VIEW_BOX, type MapCity, mapAlt } from "../../lib/organised-map";

// The cities where Davide organised events, drawn like a cover: ink line, one
// red detail (the city he organises in now), drawn once when it scrolls into
// view. Inline rather than a file because the counts come from talks.json, so
// the strokes follow the theme and need no night twin. The timing, reduced
// motion and print live in the brand's draw.css.
export function OrganisedMap({
  cities,
  className = "",
}: {
  cities: MapCity[];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const draw = () => el.setAttribute("data-drawn", "");
    if (typeof IntersectionObserver === "undefined") {
      draw();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          draw();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`draw ${className}`}>
      <svg
        viewBox={MAP_VIEW_BOX}
        role="img"
        aria-label={mapAlt(cities)}
        className="block w-full h-auto"
      >
        <path
          d={MAP_OUTLINE}
          pathLength={1}
          data-draw=""
          className="fill-none stroke-fg"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {cities.map((c) => {
          const accent = c.home ? { "data-accent": "" } : {};
          return (
            <g key={c.name} textAnchor="middle" fontSize={MAP_TEXT} className="font-mono">
              <circle
                cx={c.x}
                cy={c.y}
                r={c.r}
                data-fill=""
                {...accent}
                className={c.home ? "fill-accent" : "fill-fg"}
              />
              {c.count > 0 && (
                <text
                  x={c.x}
                  y={c.y}
                  dy="0.35em"
                  data-fill=""
                  {...accent}
                  className="font-semibold fill-bg"
                >
                  {c.count}
                </text>
              )}
              <text x={c.labelX} y={c.labelY} data-fill="" className="fill-fg">
                {c.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
