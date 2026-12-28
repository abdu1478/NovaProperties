import { Button } from "@/components/ui/button";

/** Shown when a page crashes. Uses a plain link because the router may be what failed. */
const ErrorFallback = () => (
  <div role="alert" className="wrap flex min-h-[70vh] flex-col items-start justify-center">
    <h1 className="title-xl">This page stopped working</h1>
    <p className="mt-4 text-lg text-muted-foreground">Reload it, or go back to the home page.</p>
    <div className="mt-8 flex gap-3">
      <Button size="lg" onClick={() => window.location.reload()}>
        Reload
      </Button>
      <Button asChild size="lg" variant="secondary">
        <a href="/">Home page</a>
      </Button>
    </div>
  </div>
);

export default ErrorFallback;
