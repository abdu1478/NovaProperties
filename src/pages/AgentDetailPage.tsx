import { Link, useParams } from "react-router-dom";
import Notice from "@/components/Shared/Notice";
import Photo from "@/components/Shared/Photo";
import PropertyCard from "@/components/Shared/PropertyCard";
import SampleNote from "@/components/Shared/SampleNote";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useCatalog } from "@/hooks/queries";

const AgentDetailPage = () => {
  const { id } = useParams();
  const { agents, properties, ready, sample } = useCatalog();
  const agent = agents.find((a) => a._id === id);

  if (!agent) {
    return (
      <div className="wrap min-h-[70svh] py-16">
        {ready && (
          <Notice title="This agent is not here">
            <p>They may have moved on. The others can help.</p>
            <Button asChild>
              <Link to={ROUTES.AGENTS}>See all agents</Link>
            </Button>
          </Notice>
        )}
      </div>
    );
  }

  const homes = properties.filter((p) => p.agentId === agent._id);

  return (
    <>
      <div className="on-night">
        <div className="wrap grid items-end gap-x-14 gap-y-8 pt-8 md:grid-cols-[minmax(0,26rem)_1fr] md:pt-14">
          <div className="aspect-4/5 max-h-[64svh] w-full overflow-hidden rounded-t-sm border-b-8 border-plaster max-md:order-2">
            <Photo src={agent.image} alt={agent.name} sizes="(min-width: 48rem) 26rem, 100vw" preview className="object-[50%_25%]" />
          </div>
          <div className="md:self-center md:pb-10">
            <h1 className="title-xl">{agent.name}</h1>
            <p className="mt-3 text-xl">{agent.title}</p>
            <p className="mt-1 text-muted-foreground">
              {agent.experience} of experience. Speaks {agent.languages?.join(", ")}.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {sample ? (
                <Button asChild size="lg">
                  <Link to={ROUTES.CONTACT}>Contact the office</Link>
                </Button>
              ) : (
                <>
                  <Button asChild size="lg">
                    <a href={`tel:${agent.phone}`}>Call {agent.phone}</a>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <a href={`mailto:${agent.email}`}>Email</a>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="wrap py-16">
        <SampleNote className="mb-8" />
        {homes.length > 0 && (
          <>
            <h2 className="title-lg">{agent.name.split(" ")[0]} has the keys to these</h2>
            <div className="mt-8 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
              {homes.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
};

export default AgentDetailPage;
