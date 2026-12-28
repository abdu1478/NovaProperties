import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Photo from "@/components/Shared/Photo";
import { Button } from "@/components/ui/button";

/** Photos side by side. Native scrolling gives swipes their momentum. */
const Gallery = ({ images, name }: { images: string[]; name: string }) => {
  const row = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const photos = images.length ? images : [undefined];

  const show = (i: number) => {
    const el = row.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: still ? "auto" : "smooth" });
  };

  return (
    <section aria-label="Photos" className="relative h-[58svh] overflow-hidden bg-muted md:h-[64svh]" style={{ viewTransitionName: "listing-photo" }}>
      <div
        ref={row}
        tabIndex={0}
        role="group"
        aria-label={`Photos of the ${name}`}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex size-full snap-x snap-mandatory overflow-x-auto outline-none [scrollbar-width:none] focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-inset"
      >
        {photos.map((src, i) => (
          <div key={src ?? i} className="size-full shrink-0 snap-center snap-always">
            <Photo eager={i === 0} src={src} alt={`${name}, photo ${i + 1}`} />
          </div>
        ))}
      </div>
      {photos.length > 1 && (
        <div className="glass absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center rounded-full">
          <Button variant="ghost" size="icon" onClick={() => show(index - 1)} disabled={index === 0} aria-label="Previous photo">
            <ChevronLeft className="size-5" />
          </Button>
          <span className="min-w-14 text-center font-medium tabular-nums" aria-live="polite">
            {index + 1} of {photos.length}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => show(index + 1)}
            disabled={index === photos.length - 1}
            aria-label="Next photo"
          >
            <ChevronRight className="size-5" />
          </Button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
