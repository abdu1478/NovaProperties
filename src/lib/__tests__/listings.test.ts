import { describe, expect, it } from "vitest";
import type { Property } from "@/types/models";
import { factsOf, filterListings, formatArea, type ListingFilters } from "../listings";
import { groupByNeighbourhood } from "../neighbourhoods";

const home = (over: Partial<Property>): Property => ({
  _id: "1",
  price: "12,000,000",
  location: "Bole, Addis Ababa",
  bedrooms: 3,
  bathrooms: 2,
  area: "1500",
  type: "Villa",
  category: "Buy",
  ...over,
});

const all: ListingFilters = { category: "buy", search: "", price: "any", bedrooms: "any", sort: "recommended" };

describe("filterListings", () => {
  const listings = [
    home({ _id: "a" }),
    home({ _id: "b", price: 40_000_000, location: "Kazanchis, Addis Ababa", bedrooms: 5 }),
    home({ _id: "c", category: "Rent", price: 30_000 }),
    home({ _id: "d", type: "Commercial Office", bedrooms: 0, price: 20_000_000 }),
  ];
  const ids = (over: Partial<ListingFilters>) =>
    filterListings(listings, { ...all, ...over }).map((p) => p._id);

  it("separates homes for sale from homes for rent", () => {
    expect(ids({})).toEqual(["a", "b", "d"]);
    expect(ids({ category: "rent" })).toEqual(["c"]);
  });

  it("reads prices stored as text, and treats a maximum of 0 as no limit", () => {
    expect(ids({ price: "7000000-15000000" })).toEqual(["a"]);
    expect(ids({ price: "30000000-0" })).toEqual(["b"]);
  });

  it("does not hide offices when filtering by bedrooms", () => {
    expect(ids({ bedrooms: "4" })).toEqual(["b", "d"]);
  });

  it("searches by neighbourhood and sorts by price", () => {
    expect(ids({ search: " kazan " })).toEqual(["b"]);
    expect(ids({ sort: "price-desc" })).toEqual(["b", "d", "a"]);
  });
});

describe("listing facts", () => {
  it("adds a unit only when the size has none", () => {
    expect(formatArea("1,500")).toBe("1,500 sqft");
    expect(formatArea("240 m²")).toBe("240 m²");
  });

  it("uses the singular for one", () => {
    expect(factsOf(home({ bedrooms: 1 }))[0]).toBe("1 bed");
  });
});

describe("groupByNeighbourhood", () => {
  it("puts the busiest neighbourhood first and accepts older spellings", () => {
    const groups = groupByNeighbourhood([
      home({ location: "Kazanches, Addis Ababa" }),
      home({ location: "Bole Bulbula, Addis Ababa" }),
      home({ location: "Bole, Addis Ababa" }),
      home({ location: "bole" }),
      home({ location: "Somewhere else" }),
    ]);
    expect(groups.map((g) => [g.name, g.listings.length])).toEqual([
      ["Bole", 2],
      ["Kazanchis", 1],
      ["Bole Bulbula", 1],
      ["Somewhere else", 1],
    ]);
  });
});
