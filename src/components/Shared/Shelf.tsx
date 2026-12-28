import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PropertyCard from "@/components/Shared/PropertyCard";
import { Button } from "@/components/ui/button";
import type { Property } from "@/types/models";

interface ShelfProps {
  title: string;
  listings: Property[];
  /** Shown after the title, for example a link to the full list. */
  action?: React.ReactNode;
  morph?: boolean;
}

/** A row of listings that scrolls sideways, by touch, trackpad or the arrow buttons. */
const Shelf = ({ title, listings, action, morph }: ShelfProps) => {
  const row = useRef<HTMLUListElement>(null);
  if (listings.length === 0) return null;

  const page = (direction: number) => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.current?.scrollBy({ left: direction * row.current.clientWidth * 0.7, behavior: still ? "auto" : "smooth" });
  };

  return (
    <section aria-label={title}>
      <div className="wrap flex items-end justify-between gap-4">
        <h2 className="title-lg">{title}</h2>
        <div className="flex shrink-0 items-center gap-2">
          {action}
          <div className="hidden gap-2 md:flex">
            <Button variant="secondary" size="icon" onClick={() => page(-1)} aria-label="Scroll back">
              <ChevronLeft className="size-5" />
            </Button>
            <Button variant="secondary" size="icon" onClick={() => page(1)} aria-label="Scroll forward">
              <ChevronRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>
      <ul ref={row} className="shelf mt-8 gap-5 pb-2">
        {listings.map((property) => (
          <li key={property._id} className="w-[78vw] max-w-88 shrink-0 snap-start">
            <PropertyCard property={property} morph={morph} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Shelf;
