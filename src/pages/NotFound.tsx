import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

const NotFound = () => (
  <div className="wrap flex min-h-[70vh] flex-col items-start justify-center">
    <h1 className="title-xl">There is no page here</h1>
    <p className="mt-4 text-lg text-muted-foreground">The listing may have been sold, or the address is wrong.</p>
    <Button asChild size="lg" className="mt-8">
      <Link to={ROUTES.PROPERTIES}>See the listings</Link>
    </Button>
  </div>
);

export default NotFound;
