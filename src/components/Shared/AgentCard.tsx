import { Link } from "react-router-dom";
import Photo from "@/components/Shared/Photo";
import { ROUTES } from "@/constants/routes";
import type { Agent } from "@/types/models";

const AgentCard = ({ agent }: { agent: Agent }) => (
  <article className="press relative">
    <div className="sill">
      <div className="aspect-4/5 overflow-hidden rounded-t-sm">
        <Photo src={agent.image} alt="" sizes="(min-width: 64rem) 22vw, 50vw" className="object-[50%_25%]" />
      </div>
    </div>
    <h2 className="mt-6 text-lg md:text-xl">
      <Link to={ROUTES.AGENT_DETAIL.replace(":id", agent._id)} className="after:absolute after:inset-0">
        {agent.name}
      </Link>
    </h2>
    <p className="mt-1">{agent.title}</p>
    <p className="text-muted-foreground">Speaks {agent.languages?.join(", ")}</p>
  </article>
);

export default AgentCard;
