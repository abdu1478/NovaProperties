import { Link } from "react-router-dom";
import Photo from "@/components/Shared/Photo";
import { ROUTES } from "@/constants/routes";
import { groupByNeighbourhood } from "@/lib/neighbourhoods";
import type { Property } from "@/types/models";

/** One street sign per neighbourhood, with its homes standing next to it. */
const Neighbourhoods = ({ listings }: { listings: Property[] }) => (
  <section className="wrap">
    <h2 className="title-lg">Or start with the neighbourhood</h2>
    <ul className="mt-8 grid border-t md:grid-cols-2 md:gap-x-12">
      {groupByNeighbourhood(listings)
        .slice(0, 8)
        .map(({ name, listings: homes }) => {
          const toRent = homes.filter((p) => p.category === "Rent").length;
          const toBuy = homes.length - toRent;
          const summary = [toBuy && `${toBuy} to buy`, toRent && `${toRent} to rent`].filter(Boolean).join(", ");
          return (
            <li key={name} className="border-b">
              <Link to={`${ROUTES.PROPERTIES}?${new URLSearchParams({ type: toBuy ? "buy" : "rent", search: name })}`} className="press flex items-center gap-4 py-4">
                <span className="flex-1">
                  <span className="block text-xl font-bold tracking-tight [font-stretch:125%] md:text-2xl">{name}</span>
                  <span className="text-muted-foreground">{summary}</span>
                </span>
                {homes.slice(0, 3).map((home) => (
                  <span key={home._id} className="h-18 w-14 overflow-hidden rounded-t-sm border-b-4 border-plaster md:h-20 md:w-16">
                    <Photo src={home.images?.[0]} alt="" sizes="4rem" />
                  </span>
                ))}
              </Link>
            </li>
          );
        })}
    </ul>
  </section>
);

export default Neighbourhoods;
