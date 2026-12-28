import { Link } from "react-router-dom";
import Notice from "@/components/Shared/Notice";
import PropertyCard from "@/components/Shared/PropertyCard";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useFavorites } from "@/contexts/FavoritesContext";

const FavouritesPage = () => {
  const { favorites, loading, error, refetchFavorites } = useFavorites();

  return (
    <div className="wrap min-h-[70svh] pt-8 pb-20 md:pt-12">
      <h1 className="title-xl mb-10">Saved homes</h1>

      {favorites.length > 0 ? (
        <div className="grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      ) : loading ? (
        <p role="status" className="text-lg text-muted-foreground">
          Getting your saved homes.
        </p>
      ) : error ? (
        <Notice title={error}>
          <Button onClick={refetchFavorites}>Try again</Button>
        </Notice>
      ) : (
        <Notice title="Nothing saved yet">
          <p>Press the heart on a home to keep it here.</p>
          <Button asChild>
            <Link to={ROUTES.PROPERTIES}>See the homes</Link>
          </Button>
        </Notice>
      )}
    </div>
  );
};

export default FavouritesPage;
