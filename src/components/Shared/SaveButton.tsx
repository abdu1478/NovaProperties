import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useFavorites } from "@/contexts/FavoritesContext";
import { isSample } from "@/lib/listings";
import { cn } from "@/lib/utils";

const SaveButton = ({ propertyId, className }: { propertyId: string; className?: string }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(propertyId);
  if (isSample({ _id: propertyId })) return null;

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(propertyId)}
      aria-pressed={saved}
      aria-label="Save this home"
      className={cn("press grid size-11 place-items-center rounded-md bg-night text-white", className)}
    >
      <motion.span animate={{ scale: saved ? [1, 1.25, 1] : 1 }} initial={false} transition={{ duration: 0.3 }}>
        <Heart className={cn("size-5", saved && "fill-amber text-amber")} aria-hidden="true" />
      </motion.span>
    </button>
  );
};

export default SaveButton;
