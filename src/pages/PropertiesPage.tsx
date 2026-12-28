import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import Filters from "@/components/Shared/Filters";
import Notice from "@/components/Shared/Notice";
import PropertyCard from "@/components/Shared/PropertyCard";
import SampleNote from "@/components/Shared/SampleNote";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { useCatalog } from "@/hooks/queries";
import { filterListings, NO_FILTERS, plural, type ListingFilters } from "@/lib/listings";

const PropertiesPage = () => {
  const { properties, ready } = useCatalog();
  const [filtersOpen, setFiltersOpen] = useState(false);
  // The URL holds every filter, so results can be shared and the back button works.
  const [params, setParams] = useSearchParams();

  const filters: ListingFilters = {
    category: params.get("type") === "rent" ? "rent" : "buy",
    search: params.get("search") ?? NO_FILTERS.search,
    price: params.get("price") ?? NO_FILTERS.price,
    bedrooms: params.get("bedrooms") ?? NO_FILTERS.bedrooms,
    sort: params.get("sort") ?? NO_FILTERS.sort,
  };
  const active = Object.keys(NO_FILTERS).filter((name) => params.get(name)).length;
  const results = filterListings(properties, filters);
  const count = plural(results.length, "home");

  const setFilter = (name: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === NO_FILTERS[name as keyof typeof NO_FILTERS]) next.delete(name);
    else next.set(name, value);
    // Prices for sale and for rent are on different scales.
    if (name === "type") next.delete("price");
    setParams(next, { replace: true });
  };

  const clearFilters = () => setParams({ type: filters.category }, { replace: true });
  const controls = <Filters filters={filters} onChange={setFilter} onClear={active ? clearFilters : undefined} />;

  return (
    <div className="wrap grid items-start gap-x-14 pt-8 pb-20 md:pt-12 lg:grid-cols-[19rem_1fr]">
      <aside aria-label="Filters" className="sticky top-26 max-lg:hidden">
        {controls}
      </aside>

      <div>
        <div className="flex items-end justify-between gap-4">
          <h1 className="title-xl">{filters.category === "buy" ? "Homes for sale" : "Homes to rent"}</h1>
          <p role="status" className="shrink-0 pb-1 text-lg max-lg:hidden">
            {ready && count}
          </p>
        </div>
        <SampleNote className="mt-4" />

        <div className="sticky top-14 z-30 -mx-4 mt-4 bg-background px-4 py-3 lg:hidden">
          <Button variant="secondary" size="lg" className="w-full justify-between" onClick={() => setFiltersOpen(true)} aria-haspopup="dialog">
            <span className="flex items-center gap-2.5">
              <SlidersHorizontal aria-hidden="true" />
              Filters{active > 0 && ` (${active})`}
            </span>
            {ready && count}
          </Button>
        </div>

        <div className="mt-4 min-h-[60svh] lg:mt-10">
          {ready && results.length === 0 ? (
            <Notice title="No homes match">
              <p>Try a higher budget or another neighbourhood.</p>
              <Button onClick={clearFilters}>Clear filters</Button>
            </Notice>
          ) : (
            <div className="grid gap-x-7 gap-y-11 sm:grid-cols-2">
              {results.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Sheet open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filters">
        {controls}
        <Button size="lg" className="mt-8 w-full" onClick={() => setFiltersOpen(false)}>
          Show {count}
        </Button>
      </Sheet>
    </div>
  );
};

export default PropertiesPage;
