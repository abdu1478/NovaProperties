import { Link, useLocation } from "react-router-dom";
import Photo from "@/components/Shared/Photo";
import SaveButton from "@/components/Shared/SaveButton";
import { ROUTES } from "@/constants/routes";
import { areaOf, factsOf } from "@/lib/listings";
import { cn } from "@/lib/utils";
import type { Property } from "@/types/models";
import { formatPrice } from "@/utils/formatPrice";

interface PropertyCardProps {
  property: Property;
  /** Fill the height of the grid cell instead of using a 4:3 photo. */
  fill?: boolean;
  /** For cards on a dark green background. */
  onDark?: boolean;
}

const PropertyCard = ({ property, fill = false, onDark = false }: PropertyCardProps) => {
  const { pathname, search } = useLocation();

  return (
    <article className={cn("group relative flex flex-col", fill && "h-full")}>
      <div className={cn("relative overflow-hidden rounded-lg", fill ? "aspect-4/3 lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-4/3")}>
        <Photo
          src={property.images?.[0]}
          alt=""
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <SaveButton propertyId={property._id} className="absolute top-3 right-3 z-10" />
      </div>

      <div className="mt-4">
        <p className="text-xl font-semibold tabular-nums [font-stretch:108%]">
          {formatPrice(property.price)}
          {property.category === "Rent" && <span className="text-base font-normal"> a month</span>}
        </p>
        <h3 className="mt-1 text-base font-medium tracking-normal [font-stretch:100%]">
          <Link
            to={ROUTES.PROPERTY_DETAIL.replace(":id", property._id)}
            state={{ from: pathname + search }}
            className="decoration-meskel decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-lg"
          >
            {property.type} in {areaOf(property)}
          </Link>
        </h3>
        <ul className={cn("mt-1.5 flex flex-wrap gap-x-4 text-sm", onDark ? "text-on-dark-muted" : "text-muted-foreground")}>
          {factsOf(property).map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default PropertyCard;
