import { useEffect, useState } from "react";

/** Placeholder cards. Explains the wait when the free API server is waking up. */
export default function LoadingSkeleton({ count = 6 }: { count?: number }) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div role="status">
      <p className={slow ? "mb-6 text-muted-foreground" : "sr-only"}>
        {slow ? "The listings server is starting up. This can take up to a minute." : "Loading"}
      </p>
      <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-4/3 rounded-2xl bg-muted" />
            <div className="mt-4 h-5 w-2/5 rounded bg-muted" />
            <div className="mt-2 h-4 w-3/5 rounded bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}
