import { Link } from "react-router-dom";
import LoadError from "@/components/Shared/LoadError";
import LoadingSkeleton from "@/components/Shared/LoadingSkeleton";
import PropertyCard from "@/components/Shared/PropertyCard";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useFavorites } from "@/contexts/FavoritesContext";

const FavouritesPage = () => {
  const { favorites, loading, error, refetchFavorites } = useFavorites();

  return (
    <div className="wrap py-12 lg:py-16">
      <h1 className="title-xl mb-10">Saved homes</h1>

      {loading ? (
        <LoadingSkeleton count={3} />
      ) : error ? (
        <LoadError title={error} onRetry={refetchFavorites} />
      ) : favorites.length === 0 ? (
        <div className="rounded-xl border bg-card px-6 py-14 text-center">
          <h2 className="text-xl">Nothing saved yet</h2>
          <p className="mt-2 text-muted-foreground">Press the heart on a listing to keep it here.</p>
          <Button asChild className="mt-6">
            <Link to={ROUTES.PROPERTIES}>See the listings</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavouritesPage;
