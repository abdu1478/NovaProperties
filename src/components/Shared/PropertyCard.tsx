import { Link, useLocation, useViewTransitionState } from "react-router-dom";
import Photo from "@/components/Shared/Photo";
import SaveButton from "@/components/Shared/SaveButton";
import { ROUTES } from "@/constants/routes";
import { areaOf, factsOf, rentSuffix } from "@/lib/listings";
import type { Property } from "@/types/models";
import { formatPrice } from "@/utils/formatPrice";

interface PropertyCardProps {
  property: Property;
  /** Grow the card's photo into the listing page. Only where no other listing photo has that role. */
  morph?: boolean;
}

const PropertyCard = ({ property, morph = true }: PropertyCardProps) => {
  const { pathname, search } = useLocation();
  const href = ROUTES.PROPERTY_DETAIL.replace(":id", property._id);
  const opening = useViewTransitionState(href) && morph;

  return (
    <article className="press group relative">
      <div
        className="relative aspect-4/3 overflow-hidden rounded-2xl"
        style={opening ? { viewTransitionName: "listing-photo" } : undefined}
      >
        <Photo src={property.images?.[0]} alt="" />
        <SaveButton propertyId={property._id} className="absolute top-3 right-3 z-10" />
      </div>
      <h3 className="mt-4 text-lg">
        <Link
          to={href}
          state={{ from: pathname + search }}
          viewTransition={morph}
          className="after:absolute after:inset-0 after:rounded-2xl"
        >
          {property.type} in {areaOf(property)}
        </Link>
      </h3>
      <p className="mt-0.5 text-lg tabular-nums">
        {formatPrice(property.price)}
        {rentSuffix(property)}
      </p>
      <p className="mt-1 text-muted-foreground">{factsOf(property).join(", ")}</p>
    </article>
  );
};

export default PropertyCard;
