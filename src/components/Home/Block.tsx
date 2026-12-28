import { Link, useViewTransitionState } from "react-router-dom";
import Photo from "@/components/Shared/Photo";
import { ROUTES } from "@/constants/routes";
import { nameOf, rentSuffix } from "@/lib/listings";
import { cn } from "@/lib/utils";
import type { Property } from "@/types/models";
import { formatPrice } from "@/utils/formatPrice";

/** The order homes move in: spread out from the middle, where the walk-in starts. */
const ORDER = [7, 11, 13, 5, 9, 1, 3, 17, 15, 19, 10, 14, 0, 8, 4, 16];
const WINDOWS = 20;
export const BLOCK_SIZE = ORDER.length;

const HomeWindow = ({ property, lit, lead }: { property: Property; lit: boolean; lead: boolean }) => {
  const href = ROUTES.PROPERTY_DETAIL.replace(":id", property._id);
  const opening = useViewTransitionState(href);

  return (
    <Link
      to={href}
      state={{ from: ROUTES.HOME }}
      viewTransition
      data-lead={lead || undefined}
      tabIndex={lit ? undefined : -1}
      aria-hidden={!lit}
      aria-label={`${nameOf(property)}, ${formatPrice(property.price)}${rentSuffix(property)}`}
      className={cn("group absolute inset-0 focus-visible:z-10 hover:z-10", !lit && "pointer-events-none")}
      style={opening && lit ? { viewTransitionName: "listing-photo" } : undefined}
    >
      <Photo src={property.images?.[0]} alt="" sizes="(min-width: 48rem) 9rem, 20vw" className="bg-night" />
      <span
        className={cn(
          "absolute inset-0 bg-night transition-opacity duration-300",
          lit ? "opacity-0" : "opacity-92",
        )}
      />
      <span
        className={cn(
          "absolute inset-0 shadow-[0_0_1.75rem_0.25rem_rgb(255_184_74/0.75)] ring-2 ring-amber transition-opacity duration-300 group-hover:ring-4 md:ring-3",
          !lit && "opacity-0",
        )}
      />
      <span className="absolute bottom-[calc(100%+0.75rem)] left-1/2 hidden -translate-x-1/2 rounded-md bg-night px-3 py-2 text-sm whitespace-nowrap text-white group-hover:block group-focus-visible:block">
        <span className="block font-semibold">{nameOf(property)}</span>
        {formatPrice(property.price)}
        {rentSuffix(property)}
      </span>
    </Link>
  );
};

/** Nobody home: a dark pane, some with a curtain. */
const DarkWindow = ({ index }: { index: number }) => (
  <span aria-hidden="true" className="absolute inset-0 bg-night">
    {index % 3 !== 0 && <span className={cn("absolute inset-y-0 w-2/5 bg-night-soft", index % 2 ? "left-0" : "right-0")} />}
  </span>
);

interface BlockProps {
  homes: Property[];
  isLit: (property: Property) => boolean;
  lead?: Property;
}

/** An apartment block with a home in each window. Lights are on in the homes that fit. */
const Block = ({ homes, isLit, lead }: BlockProps) => (
  <div className="flex h-full flex-col">
    {/* The roof: two water tanks and a satellite dish */}
    <div aria-hidden="true" className="flex h-[7%] items-end gap-[3%] px-[9%]">
      <span className="h-full w-[9%] rounded-t-sm bg-[#8f1b48]" />
      <span className="h-[72%] w-[9%] rounded-t-sm bg-[#8f1b48]" />
      <span className="ml-auto h-[85%] w-[8%] -rotate-24 rounded-[50%] bg-[#fbd9d9]" />
    </div>
    <div aria-hidden="true" className="-mx-[1.5%] h-[2.5%] bg-[#fbd9d9]" />
    <ul className="grid flex-1 grid-cols-5 grid-rows-4 gap-x-[4.5%] bg-plaster px-[5%] py-[3%]">
      {Array.from({ length: WINDOWS }, (_, i) => {
        const property = homes[ORDER.indexOf(i)];
        return (
          <li key={i} className="relative my-[10%] border-b-4 border-[#fbd9d9] md:border-b-6">
            {property ? <HomeWindow property={property} lit={isLit(property)} lead={property === lead} /> : <DarkWindow index={i} />}
          </li>
        );
      })}
    </ul>
    {/* The shops at street level */}
    <div aria-hidden="true" className="flex h-[13%] items-end gap-[4%] bg-[#d98a96] px-[5%]">
      <span className="h-3/4 flex-[2] border-t-6 border-[#8f1b48] bg-night" />
      <span className="h-[86%] flex-1 rounded-t-full bg-[#8f1b48]" />
      <span className="h-3/4 flex-[2] border-t-6 border-[#8f1b48] bg-night" />
    </div>
  </div>
);

export default Block;
