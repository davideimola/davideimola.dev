// The map beside the community Hosts on /sharing: the cities where Davide
// organised events, sized by how many, and the one where he organises now.
// Pure, so it is tested. Types only from content.ts (it reads the filesystem).
import type { Host, Talk } from "./content";
import { city, legendHosts } from "./sharing";

export const MAP_VIEW_BOX = "4 0 436 372";
export const MAP_TEXT = 15;

/**
 * Italy down to 42.35 north, from Natural Earth's 1:10m boundaries (public
 * domain), simplified and rounded to the brand's line. Equirectangular:
 * x = (lon - 6.4) * 52.98, y = (47.25 - lat) * 74.41.
 */
export const MAP_OUTLINE =
  "M270 364Q257 359 253 360Q249 362 251 355Q252 349 246 342Q241 335 235 333Q229 331 230 326Q231 322 224 321Q217 321 218 309Q219 298 213 289Q207 280 206 266Q204 253 200 247Q196 241 189 237Q182 234 182 236Q182 239 166 227Q150 215 149 217Q149 219 137 214Q125 210 117 214Q109 219 99 234Q88 250 73 253Q58 257 58 254Q58 250 63 244Q68 237 67 233Q67 229 58 231Q50 233 40 228Q31 224 27 213Q23 202 26 197Q30 191 32 191Q35 191 33 186Q32 181 25 177Q18 174 15 167Q11 160 23 156Q35 152 37 145Q40 138 36 134Q31 129 30 125Q30 120 25 117Q21 114 21 110Q21 106 27 102Q33 99 36 100Q40 102 50 98Q60 94 68 97Q76 99 83 91Q91 84 90 79Q89 73 96 67Q103 60 106 60Q108 61 108 68Q108 75 118 81Q128 86 127 90Q125 94 128 96Q131 97 132 101Q133 106 135 106Q138 106 139 103Q141 100 139 95Q138 90 144 83Q150 76 151 66Q153 56 157 56Q161 56 163 63Q166 71 176 68Q186 65 191 71Q195 77 197 75Q199 73 199 68Q198 63 195 61Q192 60 192 57Q192 53 197 50Q201 46 208 50Q214 53 212 48Q210 43 213 36Q215 29 229 32Q244 36 248 29Q253 21 268 21Q283 21 294 17Q306 12 305 19Q303 25 307 27Q311 28 314 35Q318 42 352 48Q387 54 378 63Q369 71 370 74Q371 77 377 79Q384 80 379 86Q374 93 378 93Q382 94 381 100Q380 107 386 109Q391 112 393 117Q396 123 392 123Q387 123 390 122Q392 122 386 115Q380 109 375 113Q371 117 370 115Q369 112 363 111Q356 110 355 115Q354 120 336 127Q318 135 323 131Q327 126 323 127Q318 127 311 136Q305 146 307 149Q309 152 311 151Q313 150 315 158Q316 167 316 165Q316 163 321 166Q325 170 321 176Q318 183 314 182Q311 180 314 203Q317 225 324 233Q332 241 357 258Q382 275 392 305Q402 336 412 350L423 363";

// Where each city sits, and where its name goes so it clears the coastline.
const PLACES: Record<string, { x: number; y: number; name: "above" | "below"; shift: number }> = {
  Florence: { x: 257, y: 259, name: "below", shift: 7 },
  Milan: { x: 148, y: 133, name: "below", shift: 0 },
  Turin: { x: 68, y: 162, name: "below", shift: 0 },
  Verona: { x: 243, y: 135, name: "above", shift: 0 },
};

export interface MapCity {
  name: string;
  count: number;
  /** The one red circle: the city of the community he runs now. */
  home: boolean;
  x: number;
  y: number;
  r: number;
  labelX: number;
  labelY: number;
}

/**
 * Every city with an organised event, the busiest first. The circle's area
 * carries the count. A city the map does not know throws: add it to PLACES
 * (or redraw the outline, south of Florence) when an event goes there.
 */
export function mapCities(talks: Talk[], hosts: Host[]): MapCity[] {
  const counts = new Map<string, number>();
  for (const talk of talks) {
    if (!talk.organizer) continue;
    const name = city(talk.location);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const home = legendHosts(hosts).find((h) => h.to === undefined && h.city)?.city;
  if (home && !counts.has(home)) counts.set(home, 0);

  return [...counts]
    .sort(([, a], [, b]) => b - a)
    .map(([name, count]) => {
      const place = PLACES[name];
      if (!place) throw new Error(`organised-map: "${name}" is not on the map, add it to PLACES`);
      const r = 11 * Math.sqrt(Math.max(count, 1));
      return {
        name,
        count,
        home: name === home,
        x: place.x,
        y: place.y,
        r: Math.round(r * 10) / 10,
        labelX: place.x + place.shift,
        labelY: Math.round(place.name === "below" ? place.y + r + MAP_TEXT + 3 : place.y - r - 8),
      };
    });
}

/** The map in words, for whoever does not see it. */
export function mapAlt(cities: MapCity[]): string {
  const counted = cities.filter((c) => c.count > 0).map((c) => `${c.name} ${c.count}`);
  const home = cities.find((c) => c.home);
  const where = `Map of northern and central Italy with the events I organised in each city: ${counted.join(", ")}.`;
  return home ? `${where} ${home.name}, in red, is where I organise now.` : where;
}
