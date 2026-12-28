import { Link, useLocation, useViewTransitionState } from "react-router-dom";
import Photo from "@/components/Shared/Photo";
import SaveButton from "@/components/Shared/SaveButton";
import { ROUTES } from "@/constants/routes";
import { factsOf, nameOf, rentSuffix } from "@/lib/listings";
import { cn } from "@/lib/utils";
import type { Property } from "@/types/models";
import { formatPrice } from "@/utils/formatPrice";

interface PropertyCardProps {
  property: Property;
  /** Twice the size, to lead a group. */
  large?: boolean;
  /** Grow the card's photo into the listing page. Only where no other photo of this listing has that role. */
  morph?: boolean;
  className?: string;
}

const PropertyCard = ({ property, large, morph = true, className }: PropertyCardProps) => {
  const { pathname, search } = useLocation();
  const href = ROUTES.PROPERTY_DETAIL.replace(":id", property._id);
  const opening = useViewTransitionState(href) && morph;

  return (
    <article className={cn("press relative flex flex-col", className)}>
      <div className="sill flex-1">
        <div
          className={cn("relative h-full overflow-hidden rounded-t-sm", large ? "aspect-4/3 lg:aspect-auto" : "aspect-3/2")}
          style={opening ? { viewTransitionName: "listing-photo" } : undefined}
        >
          <Photo
            src={property.images?.[0]}
            alt=""
            sizes={large ? "(min-width: 64rem) 55vw, 100vw" : "(min-width: 64rem) 28vw, (min-width: 40rem) 50vw, 100vw"}
            className="absolute inset-0"
          />
          <SaveButton propertyId={property._id} className="absolute top-3 right-3 z-10" />
        </div>
      </div>
      <p className={cn("price mt-6", large ? "text-3xl" : "text-2xl")}>
        {formatPrice(property.price)}
        {property.category === "Rent" && <span className="text-base font-medium tracking-normal">{rentSuffix(property)}</span>}
      </p>
      <h3 className="mt-1 text-lg font-semibold tracking-normal [font-stretch:100%]">
        <Link to={href} state={{ from: pathname + search }} viewTransition={morph} className="after:absolute after:inset-0">
          {nameOf(property)}
        </Link>
      </h3>
      <p className="text-muted-foreground">{factsOf(property).join(", ")}</p>
    </article>
  );
};

export default PropertyCard;
