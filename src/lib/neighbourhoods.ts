import type { Property } from "@/types/models";
import { areaOf } from "./listings";

// The patterns also accept the spellings used in older listings.
// Order matters: "Bole Bulbula" has to be tried before "Bole".
const PLACES: [name: string, match: RegExp][] = [
  ["Bole Bulbula", /bulbula/i],
  ["Bole", /bole/i],
  ["Kazanchis", /kazan?ch/i],
  ["Old Airport", /old airport/i],
  ["Sarbet", /s?arbet/i],
  ["Gulele", /gull?ell?e/i],
  ["Yeka", /yeka/i],
  ["Gerji", /ger[jg]i/i],
  ["CMC", /cmc/i],
  ["Ayat", /ayat/i],
  ["Asko", /asko/i],
  ["Lebu", /leb[u]/i],
];

export interface Neighbourhood {
  name: string;
  listings: Property[];
}

/** Groups listings by neighbourhood, the ones with most listings first. */
export const groupByNeighbourhood = (listings: Property[]): Neighbourhood[] => {
  const groups = new Map<string, Property[]>();
  for (const listing of listings) {
    const area = areaOf(listing);
    const name = PLACES.find(([, match]) => match.test(area))?.[0] ?? area;
    groups.set(name, [...(groups.get(name) ?? []), listing]);
  }
  return [...groups].map(([name, listings]) => ({ name, listings })).sort((a, b) => b.listings.length - a.listings.length);
};
