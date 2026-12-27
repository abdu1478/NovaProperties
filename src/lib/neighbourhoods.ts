import type { Property } from "@/types/models";
import { areaOf } from "./listings";

interface Place {
  name: string;
  match: RegExp;
  lat: number;
  lng: number;
}

// Approximate centres. The patterns also accept the spellings used in older listings.
// Order matters: "Bole Bulbula" has to be tried before "Bole".
const PLACES: Place[] = [
  { name: "Bole Bulbula", match: /bulbula/i, lat: 8.945, lng: 38.79 },
  { name: "Bole", match: /bole/i, lat: 8.997, lng: 38.787 },
  { name: "Kazanchis", match: /kazan?ch/i, lat: 9.017, lng: 38.767 },
  { name: "Old Airport", match: /old airport/i, lat: 8.99, lng: 38.722 },
  { name: "Sarbet", match: /s?arbet/i, lat: 8.981, lng: 38.741 },
  { name: "Gulele", match: /gull?ell?e/i, lat: 9.056, lng: 38.735 },
  { name: "Yeka", match: /yeka/i, lat: 9.041, lng: 38.803 },
  { name: "Gerji", match: /ger[jg]i/i, lat: 9.0, lng: 38.815 },
  { name: "CMC", match: /cmc/i, lat: 9.021, lng: 38.848 },
  { name: "Ayat", match: /ayat/i, lat: 9.031, lng: 38.878 },
  { name: "Asko", match: /asko/i, lat: 9.063, lng: 38.692 },
  { name: "Lebu", match: /leb[u]/i, lat: 8.947, lng: 38.712 },
];

const WEST = 38.665;
const EAST = 38.905;
const NORTH = 9.1;
const SOUTH = 8.925;
export const MAP = { width: 240, height: 177 };

export const project = (lat: number, lng: number) => ({
  x: ((lng - WEST) / (EAST - WEST)) * MAP.width,
  y: ((NORTH - lat) / (NORTH - SOUTH)) * MAP.height,
});

export interface Neighbourhood {
  name: string;
  slug: string;
  x: number;
  y: number;
  listings: Property[];
}

/** Groups listings by neighbourhood, ordered as a walk that starts in the west. */
export const walkOrder = (listings: Property[]): Neighbourhood[] => {
  const groups = new Map<string, Neighbourhood>();
  for (const listing of listings) {
    const place = PLACES.find((p) => p.match.test(areaOf(listing)));
    if (!place) continue;
    const group = groups.get(place.name) ?? {
      name: place.name,
      slug: place.name.toLowerCase().replace(/\s+/g, "-"),
      ...project(place.lat, place.lng),
      listings: [],
    };
    group.listings.push(listing);
    groups.set(place.name, group);
  }

  const left = [...groups.values()].sort((a, b) => a.x - b.x);
  const route = left.splice(0, 1);
  while (left.length) {
    const here = route[route.length - 1];
    const away = (n: Neighbourhood) => Math.hypot(n.x - here.x, n.y - here.y);
    left.sort((a, b) => away(a) - away(b));
    route.push(left.shift()!);
  }
  return route;
};
