import { Heart } from "lucide-react";
import { useFavorites } from "@/contexts/FavoritesContext";
import { cn } from "@/lib/utils";

const SaveButton = ({ propertyId, className }: { propertyId: string; className?: string }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(propertyId);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(propertyId)}
      aria-pressed={saved}
      aria-label="Save this home"
      className={cn(
        "grid size-11 place-items-center rounded-full bg-white text-eucalyptus shadow-md transition-transform active:scale-90",
        className,
      )}
    >
      <Heart className={cn("size-5", saved && "fill-meskel")} aria-hidden="true" />
    </button>
  );
};

export default SaveButton;
