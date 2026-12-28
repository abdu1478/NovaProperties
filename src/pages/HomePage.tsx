import { Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "@/components/Home/Hero";
import HomeStory from "@/components/Home/HomeStory";
import Neighbourhoods from "@/components/Home/Neighbourhoods";
import LoadingSkeleton from "@/components/Shared/LoadingSkeleton";
import SampleNote from "@/components/Shared/SampleNote";
import Shelf from "@/components/Shared/Shelf";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/constants/company";
import { ROUTES } from "@/constants/routes";
import { useAllProperties } from "@/hooks/queries";

const SeeAll = ({ type }: { type: "buy" | "rent" }) => (
  <Button asChild variant="secondary">
    <Link to={`${ROUTES.PROPERTIES}?type=${type}`}>See all</Link>
  </Button>
);

const HomePage = () => {
  const { data: listings } = useAllProperties();
  const lead = listings?.find((p) => p.featured) ?? listings?.[0];
  const others = listings?.filter((p) => p !== lead) ?? [];

  return (
    <>
      <Hero />
      <div className="relative z-10 -mt-8 rounded-t-4xl bg-background pt-16 md:pt-24">
        {!listings ? (
          <div className="wrap">
            <LoadingSkeleton count={3} />
          </div>
        ) : (
          <div className="grid gap-20 md:gap-32 *:min-w-0">
            <div className="grid gap-10 *:min-w-0">
              <div className="wrap empty:hidden">
                <SampleNote />
              </div>
              <Shelf title="Homes for sale" listings={others.filter((p) => p.category !== "Rent").slice(0, 8)} action={<SeeAll type="buy" />} />
            </div>
            {lead && <HomeStory property={lead} />}
            <Shelf title="Ready to rent" listings={others.filter((p) => p.category === "Rent").slice(0, 8)} action={<SeeAll type="rent" />} />
            {others.length > 0 && <Neighbourhoods listings={others} />}
          </div>
        )}

        <section className="wrap py-20 text-center md:py-32">
          <h2 className="title-xl mx-auto max-w-3xl">Seen one you like? Come and see it.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-xl text-muted-foreground">
            Tell us which home and when you are free. An agent meets you there.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link to={ROUTES.CONTACT}>Send a message</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={COMPANY.phoneHref}>
                <Phone aria-hidden="true" />
                {COMPANY.phone}
              </a>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
