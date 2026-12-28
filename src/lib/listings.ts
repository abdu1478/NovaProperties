import type { Property } from "@/types/models";
import { parsePrice } from "@/utils/formatPrice";

export type Category = "buy" | "rent";

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "buy", label: "Buy" },
  { value: "rent", label: "Rent" },
];

/** Steps of the budget slider, in ETB. Rent is by the month. */
export const BUDGETS: Record<Category, number[]> = {
  buy: [5, 10, 15, 20, 25, 30, 40].map((n) => n * 1_000_000),
  rent: [25, 40, 60, 80, 100, 120].map((n) => n * 1000),
};

export interface ListingFilters {
  category: Category;
  search: string;
  /** "any", or "min-max" where a max of 0 means no upper limit */
  price: string;
  /** "any", or the smallest number of bedrooms */
  bedrooms: string;
  sort: string;
}

export const NO_FILTERS = { search: "", price: "any", bedrooms: "any", sort: "recommended" };

export const nameOf = (p: Property) => `${p.type} in ${areaOf(p)}`;

export const isOffice = (p: Property) => /office/i.test(`${p.propertyType ?? ""} ${p.type}`);

/** True for the stand-in listings in samples.json. */
export const isSample = (p: Pick<Property, "_id">) => p._id.startsWith("sample-");

/** "Bole, Addis Ababa" -> "Bole" */
export const areaOf = (p: Property) => p.location.split(",")[0].trim();

export const rentSuffix = (p: Property) => (p.category === "Rent" ? " a month" : "");

export const formatArea = (area: string | number) =>
  /^[\d,.\s]+$/.test(String(area)) ? `${Number(String(area).replace(/[,\s]/g, "")).toLocaleString("en-US")} sqft` : String(area);

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Prices short enough to sit next to each other: 42M, 65K. */
export const shortPrice = (n: number) => (n >= 1_000_000 ? `${+(n / 1_000_000).toFixed(1)}M` : `${Math.round(n / 1000)}K`);

/** The two or three facts shown under a listing's price. */
export const factsOf = (p: Property): string[] =>
  isOffice(p)
    ? [formatArea(p.area), ...(p.parking === "Available" ? ["Parking"] : [])]
    : [plural(p.bedrooms, "bed"), plural(p.bathrooms, "bath"), formatArea(p.area)];

export const filterListings = (listings: Property[], f: ListingFilters): Property[] => {
  const term = f.search.trim().toLowerCase();
  const [min, max] = f.price === "any" ? [0, 0] : f.price.split("-").map(Number);
  const beds = f.bedrooms === "any" ? 0 : parseInt(f.bedrooms, 10);

  const result = listings.filter((p) => {
    if (p.category?.toLowerCase() !== f.category) return false;
    if (term) {
      const text = [p.location, p.address, p.description, p.type, p.propertyType].join(" ");
      if (!text.toLowerCase().includes(term)) return false;
    }
    const price = parsePrice(p.price);
    if (price < min || (max > 0 && price > max)) return false;
    return isOffice(p) || p.bedrooms >= beds;
  });

  if (f.sort === "price-asc") result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
  if (f.sort === "price-desc") result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
  if (f.sort === "newest") result.sort((a, b) => (b.yearBuilt ?? 0) - (a.yearBuilt ?? 0));
  return result;
};
