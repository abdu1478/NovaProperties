import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import FilterSheet from "@/components/Shared/FilterSheet";
import LoadingSkeleton from "@/components/Shared/LoadingSkeleton";
import PropertyCard from "@/components/Shared/PropertyCard";
import SampleNote from "@/components/Shared/SampleNote";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/choice";
import { useAllProperties } from "@/hooks/queries";
import { CATEGORIES, filterListings, type ListingFilters } from "@/lib/listings";

const PropertiesPage = () => {
  const { data } = useAllProperties();
  const [filtersOpen, setFiltersOpen] = useState(false);
  // The URL holds every filter, so results can be shared and the back button works.
  const [params, setParams] = useSearchParams();

  const filters: ListingFilters = {
    category: params.get("type") === "rent" ? "rent" : "buy",
    search: params.get("search") ?? "",
    price: params.get("price") ?? "any",
    bedrooms: params.get("bedrooms") ?? "any",
    sort: params.get("sort") ?? "recommended",
  };
  const active = ["price", "bedrooms", "sort"].filter((name) => params.has(name)).length;
  const results = filterListings(data ?? [], filters);

  const setFilter = (name: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === "any" || value === "recommended") next.delete(name);
    else next.set(name, value);
    // Prices for sale and for rent are on different scales.
    if (name === "type") next.delete("price");
    setParams(next, { replace: true });
  };

  const clearFilters = () => setParams({ type: filters.category }, { replace: true });

  return (
    <>
      <div className="wrap pt-12 pb-4 md:pt-16">
        <h1 className="title-xl">{filters.category === "buy" ? "Homes for sale" : "Homes to rent"}</h1>
      </div>

      <div className="glass sticky top-14 z-30">
        <div className="wrap grid grid-cols-[1fr_auto] gap-3 py-3 md:grid-cols-[auto_1fr_auto]">
          <Segmented
            legend="Buy or rent"
            options={CATEGORIES}
            value={filters.category}
            onChange={(v) => setFilter("type", v)}
            className="max-md:col-span-2"
          />
          <input
            type="search"
            aria-label="Neighbourhood or type of home"
            placeholder="Bole, villa, office"
            value={filters.search}
            onChange={(e) => setFilter("search", e.target.value)}
            className="h-11 min-w-0 rounded-full bg-muted px-5 text-base placeholder:text-muted-foreground"
          />
          <Button variant="secondary" onClick={() => setFiltersOpen(true)} aria-haspopup="dialog">
            <SlidersHorizontal aria-hidden="true" />
            Filters{active > 0 && ` (${active})`}
          </Button>
        </div>
      </div>

      <div className="wrap min-h-[60svh] pt-6 pb-20">
        {!data ? (
          <LoadingSkeleton />
        ) : (
          <>
            <SampleNote className="mb-8" />
            <p className="sr-only" role="status">
              {results.length} {results.length === 1 ? "listing" : "listings"}
            </p>
            {results.length === 0 ? (
              <div className="py-20 text-center">
                <h2 className="title-lg">No homes match</h2>
                <p className="mt-3 text-lg text-muted-foreground">Try a wider price range or another neighbourhood.</p>
                <Button className="mt-6" onClick={clearFilters}>
                  Clear search and filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <FilterSheet
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        filters={filters}
        onChange={setFilter}
        onClear={clearFilters}
        count={results.length}
      />
    </>
  );
};

export default PropertiesPage;
