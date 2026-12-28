import { useAllProperties } from "@/hooks/queries";
import { isSample } from "@/lib/listings";
import { cn } from "@/lib/utils";

const SampleNote = ({ className }: { className?: string }) => {
  const { data } = useAllProperties();
  if (!data?.some(isSample)) return null;

  return (
    <p role="status" className={cn("rounded-2xl bg-card px-5 py-4 text-muted-foreground", className)}>
      <strong className="font-semibold text-foreground">These are sample listings.</strong> The live ones cannot be reached
      right now, and will appear here as soon as they can.
    </p>
  );
};

export default SampleNote;
