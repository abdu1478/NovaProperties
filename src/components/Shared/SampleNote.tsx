import { useCatalog } from "@/hooks/queries";
import { cn } from "@/lib/utils";

const SampleNote = ({ className }: { className?: string }) => {
  const { sample } = useCatalog();
  if (!sample) return null;

  return (
    <p role="status" className={cn("text-muted-foreground", className)}>
      <strong className="font-semibold text-foreground">These are samples.</strong> The real listings cannot be reached right now.
      They replace these as soon as they can.
    </p>
  );
};

export default SampleNote;
