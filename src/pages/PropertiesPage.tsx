import { useSearchParams } from "react-router-dom";
import FilterControls from "@/components/Shared/FilterControls";
import LoadError from "@/components/Shared/LoadError";
import LoadingSkeleton from "@/components/Shared/LoadingSkeleton";
import Pagination from "@/components/Shared/Pagination";
import PropertyCard from "@/components/Shared/PropertyCard";
import { Button } from "@/components/ui/button";
import { useAllProperties } from "@/hooks/queries";
import { filterListings, type ListingFilters } from "@/lib/listings";

const PAGE_SIZE = 9;

const PropertiesPage = () => {
  const { data, error, isPending, isFetching, refetch } = useAllProperties();
  // The URL holds every filter, so results can be shared and the back button works.
  const [params, setParams] = useSearchParams();

  const filters: ListingFilters = {
    category: params.get("type") === "rent" ? "rent" : "buy",
    search: params.get("search") ?? "",
    price: params.get("price") ?? "any",
    bedrooms: params.get("bedrooms") ?? "any",
    sort: params.get("sort") ?? "recommended",
  };

  const results = filterListings(data?.data ?? [], filters);
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(totalPages, Math.max(1, Number(params.get("page")) || 1));

  const setFilter = (name: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === "any" || value === "recommended") next.delete(name);
    else next.set(name, value);
    next.delete("page");
    // Prices for sale and for rent are on different scales.
    if (name === "type") next.delete("price");
    setParams(next, { replace: true });
  };

  const goToPage = (n: number) => {
    const next = new URLSearchParams(params);
    next.set("page", String(n));
    setParams(next);
    window.scrollTo({ top: 0 });
  };

  const clearFilters = () => setParams({ type: filters.category }, { replace: true });

  return (
    <div className="wrap py-12 lg:py-16">
      <h1 className="title-xl">{filters.category === "buy" ? "Homes for sale" : "Homes for rent"}</h1>

      <FilterControls filters={filters} onChange={setFilter} />

      {error ? (
        <LoadError title="Listings did not load" message={error.message} onRetry={refetch} retrying={isFetching} />
      ) : isPending ? (
        <LoadingSkeleton />
      ) : results.length === 0 ? (
        <div className="rounded-xl border bg-card px-6 py-14 text-center">
          <h2 className="text-xl">No listings match these filters</h2>
          <p className="mt-2 text-muted-foreground">Try a wider price range or another neighbourhood.</p>
          <Button className="mt-6" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      ) : (
        <>
          <p className="mb-6 text-muted-foreground" role="status">
            {results.length} {results.length === 1 ? "listing" : "listings"}
          </p>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={goToPage} />
        </>
      )}
    </div>
  );
};

export default PropertiesPage;
