import type { Agent, Property, Testimonial } from "../types/models";

/** Everything the site shows that is not personal, in one piece. */
export interface Catalog {
  properties: Property[];
  agents: Agent[];
  testimonials: Testimonial[];
}

/**
 * Reads the catalog from the API. Runs in the Vercel function in api/listings.ts,
 * and straight from the browser during local development.
 */
export const loadCatalog = async (apiUrl: string, timeout: number): Promise<Catalog> => {
  const get = async <T>(path: string): Promise<T> => {
    const res = await fetch(`${apiUrl}${path}`, { signal: AbortSignal.timeout(timeout) });
    if (!res.ok) throw new Error(`${path} answered ${res.status}`);
    return res.json();
  };

  const [{ data }, agents, testimonials] = await Promise.all([
    // The API returns 14 listings unless asked for more, and 50 at most.
    get<{ data: Property[] }>("/properties?limit=50"),
    get<Agent[]>("/agents"),
    get<Testimonial[]>("/testimonials"),
  ]);
  return { properties: data, agents, testimonials };
};
