import { Link } from "react-router-dom";
import FeaturedListings from "@/components/Home/FeaturedListings";
import Hero from "@/components/Home/Hero";
import NeighbourhoodWalk from "@/components/Home/NeighbourhoodWalk";
import AgentCard from "@/components/Shared/AgentCard";
import ContactSection from "@/components/Shared/ContactSection";
import Testimonials from "@/components/Shared/Testimonials";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useAgents } from "@/hooks/queries";

const AgentsPreview = () => {
  const { data: agents = [] } = useAgents();
  if (agents.length === 0) return null;

  return (
    <section className="wrap pt-20 lg:pt-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="title-lg">The people who show you around</h2>
        <Button asChild variant="outline">
          <Link to={ROUTES.AGENTS}>See all agents</Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {agents.slice(0, 4).map((agent) => (
          <AgentCard key={agent._id} agent={agent} />
        ))}
      </div>
    </section>
  );
};

const HomePage = () => (
  <>
    <Hero />
    <FeaturedListings />
    <NeighbourhoodWalk />
    <AgentsPreview />
    <Testimonials />
    <ContactSection />
  </>
);

export default HomePage;
