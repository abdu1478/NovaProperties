import { useState } from "react";
import { ArrowLeft, Phone, Share2 } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useParams } from "react-router-dom";
import { toast } from "sonner";
import ContactForm from "@/components/Shared/ContactForm";
import Gallery from "@/components/Shared/Gallery";
import LoadError from "@/components/Shared/LoadError";
import PageLoader from "@/components/Shared/PageLoader";
import Photo from "@/components/Shared/Photo";
import SampleNote from "@/components/Shared/SampleNote";
import SaveButton from "@/components/Shared/SaveButton";
import Shelf from "@/components/Shared/Shelf";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { ROUTES } from "@/constants/routes";
import { useAgentById, useAllProperties, usePropertyById } from "@/hooks/queries";
import { areaOf, formatArea, isOffice, isSample, rentSuffix } from "@/lib/listings";
import type { Agent, Property } from "@/types/models";
import { formatPrice } from "@/utils/formatPrice";

const PropertySeo = ({ property }: { property: Property }) => {
  const name = `${property.type} in ${areaOf(property)}`;
  const title = `${name} | Nova Properties`;
  const url = `${import.meta.env.VITE_FRONTEND_URL}${ROUTES.PROPERTY_DETAIL.replace(":id", property._id)}`;
  const price = formatPrice(property.price) + rentSuffix(property);
  const description = `${name}, ${price}. ${property.interiorDescription ?? ""}`.slice(0, 160).trim();
  const image = property.images?.[0] ?? "";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {isSample(property) && <meta name="robots" content="noindex" />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RealEstateListing",
          name,
          description,
          url,
          image: property.images ?? [],
          offers: { "@type": "Offer", price: property.price, priceCurrency: "ETB" },
        })}
      </script>
    </Helmet>
  );
};

const AgentLine = ({ agent }: { agent: Agent }) => (
  <div className="flex items-center gap-4">
    <div className="size-14 shrink-0 overflow-hidden rounded-full">
      <Photo src={agent.image} alt="" className="object-[50%_25%]" />
    </div>
    <div className="min-w-0 flex-1">
      <Link to={ROUTES.AGENT_DETAIL.replace(":id", agent._id)} className="rounded font-semibold hover:underline">
        {agent.name}
      </Link>
      <p className="text-muted-foreground">{agent.title}</p>
    </div>
    <Button asChild variant="secondary" size="icon" className="bg-muted">
      <a href={`tel:${agent.phone}`} aria-label={`Call ${agent.name}`}>
        <Phone className="size-5" />
      </a>
    </Button>
  </div>
);

const PropertyDetailPage = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const [booking, setBooking] = useState(false);
  const { data: property, error, isFetching, refetch } = usePropertyById(id);
  const { data: all = [] } = useAllProperties();
  const { data: agent } = useAgentById(property?.agentId?.toString());

  if (!property) {
    return error ? (
      <div className="wrap py-20">
        <LoadError title="This listing did not load" message={error.message} onRetry={refetch} retrying={isFetching} />
      </div>
    ) : (
      <PageLoader />
    );
  }

  const name = `${property.type} in ${areaOf(property)}`;
  const sample = isSample(property);
  const similar = all.filter((p) => p._id !== property._id && p.category === property.category).slice(0, 8);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: name, url }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied");
    } catch {
      toast.error("The link could not be copied. Copy it from the address bar.");
    }
  };

  const facts = [
    ...(isOffice(property)
      ? [["Parking", property.parking]]
      : [
          ["Bedrooms", property.bedrooms],
          ["Bathrooms", property.bathrooms],
        ]),
    ["Size", formatArea(property.area)],
    ["Built", property.yearBuilt],
  ].filter(([, value]) => value !== undefined && value !== "");

  const price = (
    <p className="text-2xl font-semibold tracking-tight tabular-nums">
      {formatPrice(property.price)}
      {property.category === "Rent" && <span className="text-base font-normal tracking-normal">{rentSuffix(property)}</span>}
    </p>
  );

  return (
    <>
      <PropertySeo property={property} />

      <div key={property._id} className="relative">
        <Gallery images={property.images ?? []} name={name} />
        <div className="wrap pointer-events-none absolute inset-x-0 top-4 flex justify-between *:pointer-events-auto">
          <Link
            to={state?.from ?? ROUTES.PROPERTIES}
            viewTransition
            className="glass press flex h-11 items-center gap-2 rounded-full pr-5 pl-4 font-medium"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back
          </Link>
          <div className="flex gap-2">
            <button type="button" onClick={share} aria-label="Share" className="glass press grid size-11 place-items-center rounded-full">
              <Share2 className="size-5" aria-hidden="true" />
            </button>
            <SaveButton propertyId={property._id} />
          </div>
        </div>
      </div>

      <div className="wrap grid gap-12 py-12 md:py-20 lg:grid-cols-[1fr_24rem] lg:gap-20">
        <div>
          {sample && <SampleNote className="mb-8" />}
          <h1 className="title-xl">{name}</h1>
          <p className="mt-4 text-xl text-muted-foreground">{property.address || property.location}</p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:flex sm:flex-wrap sm:gap-x-14">
            {facts.map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="mt-1 text-muted-foreground">{label}</dt>
                <dd className="text-3xl font-semibold tracking-tight">{value}</dd>
              </div>
            ))}
          </dl>

          {(property.interiorDescription || property.description) && (
            <p className="mt-12 max-w-[38rem] text-xl leading-relaxed">{property.interiorDescription || property.description}</p>
          )}

          {!!property.features?.length && (
            <>
              <h2 className="mt-12 text-2xl">What it has</h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {property.features.map((feature) => (
                  <li key={feature} className="rounded-full bg-card px-5 py-2.5">
                    {feature}
                  </li>
                ))}
              </ul>
            </>
          )}
          {agent && (
            <div className="mt-12 rounded-2xl bg-card p-5 lg:hidden">
              <AgentLine agent={agent} />
            </div>
          )}
        </div>

        <aside aria-label="Price and viewing" className="sticky top-24 hidden gap-5 self-start rounded-3xl bg-card p-6 lg:grid">
          {price}
          <Button size="lg" onClick={() => setBooking(true)} aria-haspopup="dialog">
            Book a viewing
          </Button>
          {agent && <AgentLine agent={agent} />}
        </aside>
      </div>

      <div className="pb-20">
        <Shelf title={property.category === "Rent" ? "More to rent" : "More for sale"} listings={similar} morph={false} />
      </div>

      <div className="glass fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] lg:hidden">
        <div className="wrap flex items-center justify-between gap-4 py-3">
          {price}
          <Button onClick={() => setBooking(true)} aria-haspopup="dialog">
            Book a viewing
          </Button>
        </div>
      </div>

      <Sheet open={booking} onClose={() => setBooking(false)} title="Book a viewing">
        {sample ? (
          <p className="pb-4 text-lg text-muted-foreground">
            This home is a sample, so it cannot be visited. Live listings will be back as soon as the server answers.
          </p>
        ) : (
          <ContactForm
            subject={`Viewing: ${name}${agent ? ` (${agent.name})` : ""}`}
            propertyId={property._id}
            defaultMessage={`I would like to see this ${property.type.toLowerCase()} in ${areaOf(property)}.`}
            submitLabel="Ask for a viewing"
            onSent={() => setBooking(false)}
          />
        )}
      </Sheet>
    </>
  );
};

export default PropertyDetailPage;
