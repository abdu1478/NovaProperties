import { useState } from "react";
import AgentCard from "@/components/Shared/AgentCard";
import LoadError from "@/components/Shared/LoadError";
import LoadingSkeleton from "@/components/Shared/LoadingSkeleton";
import { Input } from "@/components/ui/input";
import { useAgents } from "@/hooks/queries";

const AgentsPage = () => {
  const { data: agents = [], error, isPending, isFetching, refetch } = useAgents();
  const [search, setSearch] = useState("");

  const term = search.trim().toLowerCase();
  const matches = agents.filter((a) =>
    [a.name, a.title, ...(a.languages ?? [])].join(" ").toLowerCase().includes(term),
  );

  return (
    <div className="wrap py-12 md:py-20">
      <h1 className="title-xl">Our agents</h1>
      <p className="mt-4 max-w-xl text-xl text-muted-foreground">
        Each listing has one agent who knows the home and shows you around it.
      </p>

      <Input
        type="search"
        aria-label="Search agents"
        placeholder="Name, specialty or language"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="my-10 max-w-md rounded-full border-0 bg-muted px-5"
      />

      {error ? (
        <LoadError title="Agents did not load" message={error.message} onRetry={refetch} retrying={isFetching} />
      ) : isPending ? (
        <LoadingSkeleton count={3} />
      ) : matches.length === 0 ? (
        <p className="py-10 text-lg text-muted-foreground">No agent matches that search.</p>
      ) : (
        <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
          {matches.map((agent) => (
            <AgentCard key={agent._id} agent={agent} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AgentsPage;
