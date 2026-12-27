import { ArrowLeft, Mail, Phone } from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";
import LoadError from "@/components/Shared/LoadError";
import PageLoader from "@/components/Shared/PageLoader";
import Photo from "@/components/Shared/Photo";
import PropertyCard from "@/components/Shared/PropertyCard";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useAgentById, useAllProperties } from "@/hooks/queries";

const AgentDetailPage = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const { data: agent, error, isPending, isFetching, refetch } = useAgentById(id);
  const { data: properties } = useAllProperties();

  if (isPending) return <PageLoader />;
  if (error || !agent) {
    return (
      <div className="wrap py-20">
        <LoadError title="This agent did not load" message={error?.message} onRetry={refetch} retrying={isFetching} />
      </div>
    );
  }

  const listings = (properties?.data ?? []).filter((p) => p.agentId === agent._id);

  return (
    <div className="wrap py-8 lg:py-12">
      <Link to={state?.from ?? ROUTES.AGENTS} className="inline-flex items-center gap-2 rounded font-medium underline-offset-4 hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="aspect-4/5 max-h-[70svh] w-full overflow-hidden rounded-xl">
          <Photo eager src={agent.image} alt={agent.name} className="object-[50%_25%]" />
        </div>
        <div className="self-center">
          <h1 className="title-xl">{agent.name}</h1>
          <p className="mt-3 text-xl text-muted-foreground">{agent.title}</p>
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5 border-y py-6">
            <div>
              <dt className="text-sm text-muted-foreground">Experience</dt>
              <dd className="mt-1 text-lg font-semibold">{agent.experience}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Languages</dt>
              <dd className="mt-1 text-lg font-semibold">{agent.languages?.join(", ")}</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={`tel:${agent.phone}`}>
                <Phone aria-hidden="true" />
                {agent.phone}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${agent.email}`}>
                <Mail aria-hidden="true" />
                Email
              </a>
            </Button>
          </div>
        </div>
      </div>

      {listings.length > 0 && (
        <section className="mt-20">
          <h2 className="title-lg">Listings with {agent.name.split(" ")[0]}</h2>
          <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default AgentDetailPage;
