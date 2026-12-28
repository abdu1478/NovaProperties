import { useState } from "react";
import AgentCard from "@/components/Shared/AgentCard";
import SampleNote from "@/components/Shared/SampleNote";
import { Input } from "@/components/ui/input";
import { useCatalog } from "@/hooks/queries";

const AgentsPage = () => {
  const { agents, ready } = useCatalog();
  const [search, setSearch] = useState("");

  const term = search.trim().toLowerCase();
  const matches = agents.filter((a) => [a.name, a.title, ...(a.languages ?? [])].join(" ").toLowerCase().includes(term));

  return (
    <div className="wrap min-h-[70svh] pt-8 pb-20 md:pt-12">
      <div className="grid items-end gap-6 md:grid-cols-[1fr_20rem]">
        <div>
          <h1 className="title-xl">The people with the keys</h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Each home has one agent who knows it and shows you around.
          </p>
        </div>
        <Input
          type="search"
          aria-label="Search agents"
          placeholder="Name, specialty or language"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <SampleNote className="mt-6" />

      {ready && matches.length === 0 && <p className="py-14 text-lg">No agent matches that search.</p>}
      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-11 sm:grid-cols-3 md:gap-x-8 lg:grid-cols-5">
        {matches.map((agent) => (
          <AgentCard key={agent._id} agent={agent} />
        ))}
      </div>
    </div>
  );
};

export default AgentsPage;
