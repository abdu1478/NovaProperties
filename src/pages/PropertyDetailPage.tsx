import { useState } from "react";
import { ArrowLeft, Check, Share2 } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useParams } from "react-router-dom";
import { toast } from "sonner";
import ContactForm from "@/components/Shared/ContactForm";
import LoadError from "@/components/Shared/LoadError";
import PageLoader from "@/components/Shared/PageLoader";
import Photo from "@/components/Shared/Photo";
import SaveButton from "@/components/Shared/SaveButton";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useAgentById, usePropertyById } from "@/hooks/queries";
import { areaOf, formatArea, isOffice } from "@/lib/listings";
import { cn } from "@/lib/utils";
import type { Agent, Property } from "@/types/models";
import { formatPrice } from "@/utils/formatPrice";

const PropertySeo = ({ property }: { property: Property }) => {
  const name = `${property.type} in ${areaOf(property)}`;
  const title = `${name} | Nova Properties`;
  const url = `${import.meta.env.VITE_FRONTEND_URL}${ROUTES.PROPERTY_DETAIL.replace(":id", property._id)}`;
  const price = formatPrice(property.price) + (property.category === "Rent" ? " a month" : "");
  const description = `${name}, ${price}. ${property.interiorDescription ?? ""}`.slice(0, 160).trim();
  const image = property.images?.[0] ?? "";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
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

const Gallery = ({ property }: { property: Property }) => {
  const images = property.images ?? [];
  const [index, setIndex] = useState(0);

  return (
    <section aria-label="Photos">
      <div className="aspect-4/3 overflow-hidden rounded-xl sm:aspect-16/9">
        <Photo eager src={images[index]} alt={`${property.type} in ${areaOf(property)}, photo ${index + 1}`} />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-3">
          {images.map((image, i) => (
            <button
              key={image}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-pressed={i === index}
              className={cn(
                "aspect-4/3 w-24 overflow-hidden rounded-md border-3 border-transparent sm:w-32",
                i === index && "border-meskel",
              )}
            >
              <Photo src={image} alt="" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

const AgentLine = ({ agent }: { agent: Agent }) => (
  <div className="mb-6 flex items-center gap-4">
    <div className="size-16 shrink-0 overflow-hidden rounded-full">
      <Photo src={agent.image} alt="" className="object-[50%_25%]" />
    </div>
    <div>
      <Link to={ROUTES.AGENT_DETAIL.replace(":id", agent._id)} className="text-lg font-semibold underline-offset-4 hover:underline">
        {agent.name}
      </Link>
      <p className="text-muted-foreground">{agent.title}</p>
    </div>
  </div>
);

const PropertyDetailPage = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const { data: property, error, isPending, isFetching, refetch } = usePropertyById(id);
  const { data: agent } = useAgentById(property?.agentId?.toString());

  if (isPending) return <PageLoader />;
  if (error || !property) {
    return (
      <div className="wrap py-20">
        <LoadError title="This listing did not load" message={error?.message} onRetry={refetch} retrying={isFetching} />
      </div>
    );
  }

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: `${property.type} in ${areaOf(property)}`, url }).catch(() => {});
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

  return (
    <div className="wrap py-8 lg:py-12">
      <PropertySeo property={property} />

      <div className="mb-6 flex items-center justify-between">
        <Link to={state?.from ?? ROUTES.PROPERTIES} className="flex items-center gap-2 rounded font-medium underline-offset-4 hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back
        </Link>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={share}>
            <Share2 aria-hidden="true" />
            Share
          </Button>
          <SaveButton propertyId={property._id} />
        </div>
      </div>

      <Gallery property={property} />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <h1 className="title-lg">
            {property.type} in {areaOf(property)}
          </h1>
          <p className="mt-3 text-2xl font-semibold tabular-nums">
            {formatPrice(property.price)}
            {property.category === "Rent" && <span className="text-lg font-normal"> a month</span>}
          </p>
          <p className="mt-1 text-muted-foreground">{property.address || property.location}</p>

          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5 border-y py-6">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-lg font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          {(property.interiorDescription || property.description) && (
            <p className="mt-8 max-w-prose text-lg leading-relaxed">
              {property.interiorDescription || property.description}
            </p>
          )}

          {!!property.features?.length && (
            <>
              <h2 className="mt-10 text-xl">What it has</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="size-5 shrink-0 text-primary" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="self-start rounded-xl bg-card p-6 lg:sticky lg:top-24">
          <h2 className="mb-5 text-xl">Book a viewing</h2>
          {agent && <AgentLine agent={agent} />}
          <ContactForm
            subject={`Viewing: ${property.type} in ${areaOf(property)}${agent ? ` (${agent.name})` : ""}`}
            propertyId={property._id}
            defaultMessage={`I would like to see this ${property.type.toLowerCase()} in ${areaOf(property)}.`}
            submitLabel="Ask for a viewing"
          />
        </aside>
      </div>
    </div>
  );
};

export default PropertyDetailPage;
