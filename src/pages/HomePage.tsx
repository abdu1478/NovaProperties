import { Link } from "react-router-dom";
import Door from "@/components/Home/Door";
import Hero from "@/components/Home/Hero";
import Neighbourhoods from "@/components/Home/Neighbourhoods";
import PropertyCard from "@/components/Shared/PropertyCard";
import SampleNote from "@/components/Shared/SampleNote";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/constants/company";
import { ROUTES } from "@/constants/routes";
import { useCatalog } from "@/hooks/queries";
import type { Property } from "@/types/models";

interface GroupProps {
  title: string;
  type: "buy" | "rent";
  homes: Property[];
}

/** One large home and four more beside it. */
const Group = ({ title, type, homes }: GroupProps) =>
  homes.length > 0 && (
    <section className="wrap">
      <div className="flex items-end justify-between gap-4">
        <h2 className="title-lg">{title}</h2>
        <Button asChild variant="secondary">
          <Link to={`${ROUTES.PROPERTIES}?type=${type}`}>See all</Link>
        </Button>
      </div>
      <div className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {homes.slice(0, 5).map((property, i) => (
          <PropertyCard
            key={property._id}
            property={property}
            large={i === 0}
            morph={false}
            className={i === 0 ? "sm:col-span-2 lg:row-span-2" : undefined}
          />
        ))}
      </div>
    </section>
  );

const HomePage = () => {
  const { properties } = useCatalog();
  const forRent = properties.filter((p) => p.category === "Rent");
  // The first home for sale is the one behind the window.
  const forSale = properties.filter((p) => p.category !== "Rent").slice(1);

  return (
    <>
      <Hero listings={properties} />

      <div className="grid gap-20 py-16 *:min-w-0 md:gap-28 md:py-24">
        <div className="grid gap-10">
          <div className="wrap empty:hidden">
            <SampleNote />
          </div>
          <Group title="Homes for sale" type="buy" homes={forSale} />
        </div>
        <Group title="Homes to rent" type="rent" homes={forRent} />
        {properties.length > 0 && <Neighbourhoods listings={properties} />}
      </div>

      <section className="on-night">
        <div className="wrap grid items-end gap-10 pt-16 md:grid-cols-[1fr_auto] md:pt-0">
          <div className="md:self-center md:py-24">
            <h2 className="title-xl">Seen one you like? Come and knock.</h2>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Tell us which home and when you are free. An agent meets you at the door.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to={ROUTES.CONTACT}>Book a viewing</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href={COMPANY.phoneHref}>Call {COMPANY.phone}</a>
              </Button>
            </div>
          </div>
          <div className="mx-auto w-64 md:w-[min(30vw,26rem)] md:pt-16">
            <Door />
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
