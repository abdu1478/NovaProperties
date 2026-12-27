import { Link } from "react-router-dom";
import LoadError from "@/components/Shared/LoadError";
import LoadingSkeleton from "@/components/Shared/LoadingSkeleton";
import PropertyCard from "@/components/Shared/PropertyCard";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useFeaturedProperties } from "@/hooks/queries";

const FeaturedListings = () => {
  const { data, error, isPending, isFetching, refetch } = useFeaturedProperties();
  const [lead, ...others] = data ?? [];

  if (data && !lead) return null;

  return (
    <section className="wrap py-20 lg:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="title-lg">Homes to look at first</h2>
        <Button asChild variant="outline">
          <Link to={ROUTES.PROPERTIES}>See all listings</Link>
        </Button>
      </div>

      {error ? (
        <LoadError title="Listings did not load" message={error.message} onRetry={refetch} retrying={isFetching} />
      ) : isPending ? (
        <LoadingSkeleton count={3} />
      ) : (
        <div className="grid gap-x-6 gap-y-10 lg:grid-cols-[1.7fr_1fr]">
          <PropertyCard property={lead} fill />
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-1">
            {others.slice(0, 2).map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedListings;
