import { Button } from "@/components/ui/button";

interface LoadErrorProps {
  title: string;
  message?: string;
  onRetry: () => void;
  retrying?: boolean;
}

const LoadError = ({ title, message, onRetry, retrying }: LoadErrorProps) => (
  <div role="alert" className="rounded-xl border bg-card px-6 py-12 text-center">
    <h3 className="text-xl">{title}</h3>
    {message && <p className="mx-auto mt-2 max-w-md text-muted-foreground">{message}</p>}
    <Button className="mt-6" onClick={onRetry} disabled={retrying}>
      {retrying ? "Trying again…" : "Try again"}
    </Button>
  </div>
);

export default LoadError;
