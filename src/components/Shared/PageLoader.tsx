import { Loader2 } from "lucide-react";

const PageLoader = () => (
  <div className="flex min-h-[70vh] items-center justify-center" role="status">
    <Loader2 className="size-7 animate-spin text-primary" aria-hidden="true" />
    <span className="sr-only">Loading</span>
  </div>
);

export default PageLoader;
