import { useState } from "react";
import { ArrowLeft, Check, Phone, Share2 } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useParams } from "react-router-dom";
import { toast } from "sonner";
import ContactForm from "@/components/Shared/ContactForm";
import Gallery from "@/components/Shared/Gallery";
import Notice from "@/components/Shared/Notice";
import Photo from "@/components/Shared/Photo";
import PropertyCard from "@/components/Shared/PropertyCard";
import SampleNote from "@/components/Shared/SampleNote";
import SaveButton from "@/components/Shared/SaveButton";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { ROUTES } from "@/constants/routes";
import { useCatalog, useProperty } from "@/hooks/queries";
import { areaOf, factsOf, formatArea, isOffice, isSample, nameOf, rentSuffix } from "@/lib/listings";
import type { Agent, Property } from "@/types/models";
import { formatPrice } from "@/utils/formatPrice";

const PropertySeo = ({ property }: { property: Property }) => {
  const name = nameOf(property);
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
    <div className="h-20 w-16 shrink-0 overflow-hidden rounded-t-sm border-b-4 border-plaster">
      <Photo src={agent.image} alt="" sizes="4rem" className="object-[50%_25%]" />
    </div>
    <div className="min-w-0 flex-1">
      <Link to={ROUTES.AGENT_DETAIL.replace(":id", agent._id)} className="rounded font-semibold hover:underline">
        {agent.name}
      </Link>
      <p className="text-muted-foreground">{agent.title}</p>
    </div>
    {agent.phone && (
      <Button asChild variant="secondary" size="icon">
        <a href={`tel:${agent.phone}`} aria-label={`Call ${agent.name}`}>
          <Phone className="size-5" />
        </a>
      </Button>
    )}
  </div>
);

const PropertyDetailPage = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const [booking, setBooking] = useState(false);
  const { property, missing } = useProperty(id);
  const { properties, agents } = useCatalog();

  if (!property) {
    return (
      <div className="wrap min-h-[70svh] py-16">
        {missing && (
          <Notice title="This home is not here">
            <p>It may have been sold or let.</p>
            <Button asChild>
              <Link to={ROUTES.PROPERTIES}>See the homes</Link>
            </Button>
          </Notice>
        )}
      </div>
    );
  }

  const name = nameOf(property);
  const sample = isSample(property);
  const agent = agents.find((a) => a._id === property.agentId);
  const similar = properties.filter((p) => p._id !== property._id && p.category === property.category).slice(0, 3);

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
    <p className="price text-2xl lg:text-3xl">
      {formatPrice(property.price)}
      {property.category === "Rent" && <span className="text-base font-medium tracking-normal">{rentSuffix(property)}</span>}
    </p>
  );

  return (
    <>
      <PropertySeo property={property} />

      <div className="on-night">
        <div className="wrap flex justify-between py-2">
          <Button asChild variant="ghost" className="-ml-4 px-4">
            <Link to={state?.from ?? ROUTES.PROPERTIES} viewTransition>
              <ArrowLeft aria-hidden="true" />
              Back
            </Link>
          </Button>
          <div className="flex gap-1">
            <Button variant="ghost" onClick={share}>
              <Share2 aria-hidden="true" />
              Share
            </Button>
            <SaveButton propertyId={property._id} />
          </div>
        </div>
      </div>
      <Gallery key={property._id} images={property.images ?? []} name={name} />

      <div className="wrap grid gap-12 py-10 md:py-16 lg:grid-cols-[1fr_24rem] lg:gap-20">
        <div>
          <h1 className="title-xl">{name}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{property.address || property.location}</p>
          <SampleNote className="mt-3" />

          <dl className="mt-8 grid grid-cols-2 border-y sm:flex">
            {facts.map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse py-4 sm:flex-1">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="price text-2xl">{value}</dd>
              </div>
            ))}
          </dl>

          {(property.interiorDescription || property.description) && (
            <p className="mt-8 max-w-[40rem] text-lg leading-relaxed md:text-xl md:leading-relaxed">
              {property.interiorDescription || property.description}
            </p>
          )}

          {!!property.features?.length && (
            <>
              <h2 className="mt-10 text-xl md:text-2xl">What it has</h2>
              <ul className="mt-4 grid max-w-[40rem] gap-x-10 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 py-2 text-lg">
                    <Check className="size-5 shrink-0 text-primary" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </>
          )}
          {agent && (
            <div className="mt-10 lg:hidden">
              <AgentLine agent={agent} />
            </div>
          )}
        </div>

        <aside aria-label="Price and viewing" className="on-night sticky top-22 hidden gap-5 self-start rounded-lg p-7 lg:grid">
          <div>
            {price}
            <p className="mt-1 text-muted-foreground">{factsOf(property).join(", ")}</p>
          </div>
          <Button size="lg" onClick={() => setBooking(true)} aria-haspopup="dialog">
            Book a viewing
          </Button>
          {agent && <AgentLine agent={agent} />}
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="wrap pb-20">
          <h2 className="title-lg">{property.category === "Rent" ? "More to rent" : "More for sale"}</h2>
          <div className="mt-8 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => (
              <PropertyCard key={p._id} property={p} morph={false} />
            ))}
          </div>
        </section>
      )}

      <div className="on-night fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] lg:hidden">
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
            This home is a sample, so it cannot be visited. The real listings will be back as soon as the server answers.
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
