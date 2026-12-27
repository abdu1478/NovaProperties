import { Link, useLocation } from "react-router-dom";
import Photo from "@/components/Shared/Photo";
import { ROUTES } from "@/constants/routes";
import type { Agent } from "@/types/models";

const AgentCard = ({ agent }: { agent: Agent }) => {
  const { pathname } = useLocation();

  return (
    <article className="group relative">
      <div className="aspect-4/5 overflow-hidden rounded-lg">
        <Photo src={agent.image} alt="" className="object-[50%_25%]" />
      </div>
      <h3 className="mt-4 text-lg">
        <Link
          to={ROUTES.AGENT_DETAIL.replace(":id", agent._id)}
          state={{ from: pathname }}
          className="decoration-meskel decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0"
        >
          {agent.name}
        </Link>
      </h3>
      <p className="mt-1 text-muted-foreground">{agent.title}</p>
      <p className="mt-1 text-sm text-muted-foreground">Speaks {agent.languages?.join(", ")}</p>
    </article>
  );
};

export default AgentCard;
