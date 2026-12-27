import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/contexts/AuthContext";
import type { Property } from "@/types/models";
import {
  deleteFavouriteProperty,
  fetchFavouriteProperties,
  setFavouriteProperty,
} from "@/utils/api";

interface FavoritesContextType {
  favorites: Property[];
  loading: boolean;
  error: string | null;
  isFavorite: (propertyId: string) => boolean;
  toggleFavorite: (propertyId: string) => Promise<void>;
  refetchFavorites: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export const FavoritesProvider = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const userId = user?.id;
  const [favorites, setFavorites] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const saving = useRef(new Set<string>());

  const refetchFavorites = useCallback(async () => {
    setLoading(true);
    try {
      setFavorites(await fetchFavouriteProperties());
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Your saved homes could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (userId) {
      refetchFavorites();
    } else {
      setFavorites([]);
      setLoading(false);
    }
  }, [userId, refetchFavorites]);

  const isFavorite = useCallback(
    (propertyId: string) => favorites.some((p) => p._id === propertyId),
    [favorites],
  );

  const toggleFavorite = useCallback(
    async (propertyId: string) => {
      if (!userId) {
        toast.info("Sign in to save homes", {
          action: { label: "Sign in", onClick: () => window.location.assign(ROUTES.SIGNIN) },
        });
        return;
      }
      if (saving.current.has(propertyId)) return;
      saving.current.add(propertyId);

      const wasSaved = isFavorite(propertyId);
      try {
        setFavorites(
          wasSaved
            ? await deleteFavouriteProperty(propertyId)
            : await setFavouriteProperty(propertyId),
        );
        toast.success(wasSaved ? "Removed from saved homes" : "Saved");
      } catch (err) {
        console.error(err);
        toast.error("That change was not saved. Please try again.");
      } finally {
        saving.current.delete(propertyId);
      }
    },
    [userId, isFavorite],
  );

  const value = useMemo(
    () => ({ favorites, loading, error, isFavorite, toggleFavorite, refetchFavorites }),
    [favorites, loading, error, isFavorite, toggleFavorite, refetchFavorites],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites must be used within a FavoritesProvider");
  return context;
};
