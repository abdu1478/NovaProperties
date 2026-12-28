import { Link } from "react-router-dom";
import Photo from "@/components/Shared/Photo";
import { ROUTES } from "@/constants/routes";
import { groupByNeighbourhood } from "@/lib/neighbourhoods";
import { cn } from "@/lib/utils";
import type { Property } from "@/types/models";

const Neighbourhoods = ({ listings }: { listings: Property[] }) => (
  <section className="wrap">
    <h2 className="title-lg">Start with the neighbourhood</h2>
    <ul className="mt-8 grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[15rem] md:grid-cols-4 md:gap-5">
      {groupByNeighbourhood(listings)
        .slice(0, 5)
        .map(({ name, listings: [first, ...rest] }, i) => {
          const type = first.category === "Rent" ? "rent" : "buy";
          return (
            <li key={name} className={cn(i === 0 && "col-span-2 row-span-2")}>
              <Link
                to={`${ROUTES.PROPERTIES}?${new URLSearchParams({ type, search: name })}`}
                className="press relative block size-full overflow-hidden rounded-2xl text-white"
              >
                {/* The largest tile shows a second home, so it does not repeat the photo above it. */}
                <Photo src={(rest[0] ?? first).images?.[0]} alt="" />
                <span className="absolute inset-0 bg-linear-to-t from-black/75 to-transparent to-60%" />
                <span className={cn("absolute bottom-4 left-5 text-xl font-semibold", i === 0 && "md:text-4xl md:tracking-tight")}>
                  {name}
                </span>
              </Link>
            </li>
          );
        })}
    </ul>
  </section>
);

export default Neighbourhoods;
