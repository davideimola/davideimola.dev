// PROTOTYPE, throwaway (issue #167). Question: does a drawn map of the cities
// where Davide organised read without a sentence, and does it earn the place of
// the Open Source Day photo beside the Host legend? Four maps plus today's
// photo, switchable via ?variant= on /sharing#organising.
import { DrawOnView } from "../../../components/ui/PrototypeDrawOnView";
import type { Talk } from "../../../lib/content";
import { city } from "../../../lib/sharing";

export const VARIANTS = [
  { key: "today", name: "Photo, as it is" },
  { key: "A", name: "Plain dots" },
  { key: "B", name: "Big map, counted" },
  { key: "C", name: "Route in time order" },
  { key: "D", name: "Then, lately, next" },
];

// Italy north of 42.35, Natural Earth 10m, simplified and rounded.
const OUTLINE =
  "M270 364Q257 359 253 360Q249 362 251 355Q252 349 246 342Q241 335 235 333Q229 331 230 326Q231 322 224 321Q217 321 218 309Q219 298 213 289Q207 280 206 266Q204 253 200 247Q196 241 189 237Q182 234 182 236Q182 239 166 227Q150 215 149 217Q149 219 137 214Q125 210 117 214Q109 219 99 234Q88 250 73 253Q58 257 58 254Q58 250 63 244Q68 237 67 233Q67 229 58 231Q50 233 40 228Q31 224 27 213Q23 202 26 197Q30 191 32 191Q35 191 33 186Q32 181 25 177Q18 174 15 167Q11 160 23 156Q35 152 37 145Q40 138 36 134Q31 129 30 125Q30 120 25 117Q21 114 21 110Q21 106 27 102Q33 99 36 100Q40 102 50 98Q60 94 68 97Q76 99 83 91Q91 84 90 79Q89 73 96 67Q103 60 106 60Q108 61 108 68Q108 75 118 81Q128 86 127 90Q125 94 128 96Q131 97 132 101Q133 106 135 106Q138 106 139 103Q141 100 139 95Q138 90 144 83Q150 76 151 66Q153 56 157 56Q161 56 163 63Q166 71 176 68Q186 65 191 71Q195 77 197 75Q199 73 199 68Q198 63 195 61Q192 60 192 57Q192 53 197 50Q201 46 208 50Q214 53 212 48Q210 43 213 36Q215 29 229 32Q244 36 248 29Q253 21 268 21Q283 21 294 17Q306 12 305 19Q303 25 307 27Q311 28 314 35Q318 42 352 48Q387 54 378 63Q369 71 370 74Q371 77 377 79Q384 80 379 86Q374 93 378 93Q382 94 381 100Q380 107 386 109Q391 112 393 117Q396 123 392 123Q387 123 390 122Q392 122 386 115Q380 109 375 113Q371 117 370 115Q369 112 363 111Q356 110 355 115Q354 120 336 127Q318 135 323 131Q327 126 323 127Q318 127 311 136Q305 146 307 149Q309 152 311 151Q313 150 315 158Q316 167 316 165Q316 163 321 166Q325 170 321 176Q318 183 314 182Q311 180 314 203Q317 225 324 233Q332 241 357 258Q382 275 392 305Q402 336 412 350L423 363";

type Anchor = "start" | "middle" | "end";
const CITIES: Record<string, { x: number; y: number; dx: number; dy: number; anchor: Anchor }> = {
  Florence: { x: 257, y: 259, dx: -29, dy: 32, anchor: "start" },
  Milan: { x: 148, y: 133, dx: 0, dy: 30, anchor: "middle" },
  Turin: { x: 68, y: 162, dx: -24, dy: 32, anchor: "start" },
  Verona: { x: 243, y: 135, dx: 0, dy: -16, anchor: "middle" },
};
const HOME = "Verona";

interface MapProps {
  /** City to number of events. */
  counts: Record<string, number>;
  alt: string;
  /** The city drawn in red, if this map has one. */
  red?: string;
  weighted?: boolean;
  route?: string[];
  textSize?: number;
}

function ItalyMap({ counts, alt, red, weighted, route, textSize = 20 }: MapProps) {
  return (
    <DrawOnView>
      <svg
        viewBox="4 0 436 372"
        role="img"
        aria-label={alt}
        className="block w-full h-auto text-fg"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={OUTLINE} pathLength={1} data-draw="" />
        {route && <path d={routePath(route)} pathLength={1} data-draw="" />}
        {Object.entries(counts).map(([name, n]) => {
          const c = CITIES[name];
          const accent = name === red ? { "data-accent": "" } : {};
          // Area, not radius, carries the count.
          const r = weighted ? 11 * Math.sqrt(Math.max(n, 1)) : 7;
          const dy = !weighted ? c.dy : c.dy > 0 ? r + textSize + 3 : -(r + 8);
          return (
            <g key={name} stroke="none">
              <circle
                cx={c.x}
                cy={c.y}
                r={r}
                className={name === red ? "fill-accent" : "fill-fg"}
                data-fill=""
                {...accent}
              />
              <text
                x={c.x + c.dx}
                y={c.y + dy}
                textAnchor={c.anchor}
                fontSize={textSize}
                className="font-mono fill-fg"
                data-fill=""
              >
                {name}
              </text>
              {weighted && n > 0 && (
                <text
                  x={c.x}
                  y={c.y}
                  dy="0.35em"
                  textAnchor="middle"
                  fontSize={textSize}
                  className="font-mono font-semibold fill-bg"
                  data-fill=""
                  {...accent}
                >
                  {n}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </DrawOnView>
  );
}

// Each leg bows to its own side, and a repeated leg bows further, so a trip
// made twice stays visible as two lines.
function routePath(stops: string[]): string {
  const seen = new Map<string, number>();
  return stops
    .slice(1)
    .map((to, i) => {
      const a = CITIES[stops[i]];
      const b = CITIES[to];
      const key = `${stops[i]}>${to}`;
      const n = (seen.get(key) ?? 0) + 1;
      seen.set(key, n);
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      const bow = 14 * n;
      const mx = (a.x + b.x) / 2 - ((b.y - a.y) / len) * bow * 2;
      const my = (a.y + b.y) / 2 + ((b.x - a.x) / len) * bow * 2;
      return `M${a.x} ${a.y}Q${mx.toFixed(0)} ${my.toFixed(0)} ${b.x} ${b.y}`;
    })
    .join("");
}

function count(talks: Talk[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const t of talks) out[city(t.location)] = (out[city(t.location)] ?? 0) + 1;
  return out;
}

const list = (c: Record<string, number>) =>
  Object.entries(c)
    .map(([k, n]) => `${k} ${n}`)
    .join(", ");

export function PrototypeMap({
  variant,
  talks,
  legend,
}: {
  variant: string;
  talks: Talk[];
  legend: React.ReactNode;
}) {
  const organised = talks.filter((t) => t.organizer).sort((a, b) => a.date.localeCompare(b.date));
  const all = count(organised);
  const alt = `Map of northern and central Italy with the cities where I organised events: ${list(all)}. Verona, in red, is where I organise now.`;

  // A: the ticket, literally. Same slot as the photo.
  if (variant === "A") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_260px] gap-8 md:gap-10 items-start">
        {legend}
        <ItalyMap counts={all} red={HOME} alt={alt} textSize={22} />
      </div>
    );
  }

  // B: the map leads and the Hosts read beside it.
  if (variant === "B") {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
        <ItalyMap counts={all} red={HOME} weighted alt={alt} textSize={15} />
        {legend}
      </div>
    );
  }

  // C: one line through the cities in the order they happened, ending home.
  if (variant === "C") {
    const stops = [...organised.map((t) => city(t.location)), HOME].filter(
      (c, i, a) => c !== a[i - 1]
    );
    return (
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_340px] gap-8 md:gap-10 items-start">
        {legend}
        <ItalyMap counts={all} red={HOME} route={stops} alt={alt} textSize={18} />
      </div>
    );
  }

  // D: three small maps under the legend, so the change is the picture.
  const before = organised.filter((t) => t.date < "2025");
  const lately = organised.filter((t) => t.date >= "2025");
  const panels = [
    { title: "2023 to 2024", counts: count(before), red: undefined },
    { title: "2025 to 2026", counts: count(lately), red: undefined },
    { title: "Next", counts: { [HOME]: 0 }, red: HOME },
  ];
  return (
    <div className="flex flex-col gap-10">
      {legend}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {panels.map((p) => (
          <figure key={p.title} className="m-0 flex flex-col gap-3">
            <figcaption className="font-mono text-[13px] text-fg-subtle">{p.title}</figcaption>
            <ItalyMap
              counts={p.counts}
              red={p.red}
              weighted
              alt={`${p.title}: ${p.red ? "Verona" : list(p.counts)}`}
              textSize={22}
            />
          </figure>
        ))}
      </div>
    </div>
  );
}
