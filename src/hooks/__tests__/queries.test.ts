import { QueryClient } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Catalog } from "@/lib/catalog";
import { isSample } from "@/lib/listings";

const fetchCatalog = vi.fn<() => Promise<Catalog>>();
vi.mock("@/utils/api", () => ({ fetchCatalog: () => fetchCatalog(), fetchIndividualProperty: vi.fn() }));

import { fetchOrSample } from "../queries";

const live = { properties: [{ _id: "real" }], agents: [], testimonials: [] } as unknown as Catalog;
const after = <T>(ms: number, value: T) => new Promise<T>((resolve) => setTimeout(() => resolve(value), ms));
const shows = (catalog?: Catalog) => (catalog?.properties.some(isSample) ? "samples" : "live");

let client: QueryClient;
beforeEach(async () => {
  client = new QueryClient();
  await import("@/lib/samples.json");
  vi.useFakeTimers();
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => vi.useRealTimers());

describe("fetchOrSample", () => {
  it("shows the live listings when they arrive in time", async () => {
    fetchCatalog.mockReturnValue(after(100, live));
    const result = fetchOrSample(client);
    await vi.advanceTimersByTimeAsync(100);
    expect(shows(await result)).toBe("live");
  });

  it("shows samples when the listings are slow, then swaps in the live ones", async () => {
    fetchCatalog.mockReturnValue(after(40_000, live));
    const result = fetchOrSample(client);
    await vi.advanceTimersByTimeAsync(700);
    expect(shows(await result)).toBe("samples");
    await vi.advanceTimersByTimeAsync(40_000);
    expect(client.getQueryData(["catalog"])).toEqual(live);
  });

  it("shows samples when the listings cannot be reached", async () => {
    fetchCatalog.mockRejectedValue(new Error("down"));
    expect(shows(await fetchOrSample(client))).toBe("samples");
  });

  it("never swaps live listings for samples", async () => {
    client.setQueryData(["catalog"], live);
    fetchCatalog.mockRejectedValue(new Error("down"));
    await expect(fetchOrSample(client)).rejects.toThrow("down");
  });
});
