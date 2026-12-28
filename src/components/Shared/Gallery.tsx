import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Photo from "@/components/Shared/Photo";
import { Button } from "@/components/ui/button";

/** Photos side by side, with the next one in view. Native scrolling gives swipes their momentum. */
const Gallery = ({ images, name }: { images: string[]; name: string }) => {
  const row = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const photos = images.length ? images : [undefined];

  const handleScroll = () => {
    const el = row.current!;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    const width = (el.firstElementChild as HTMLElement).offsetWidth;
    setIndex(atEnd && el.scrollLeft > 0 ? photos.length - 1 : Math.round(el.scrollLeft / width));
  };

  const show = (i: number) => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const photo = row.current!.children[i] as HTMLElement;
    row.current!.scrollTo({ left: photo.offsetLeft, behavior: still ? "auto" : "smooth" });
  };

  return (
    <section aria-label="Photos" className="relative">
      <div
        ref={row}
        tabIndex={0}
        role="group"
        aria-label={`Photos of the ${name}`}
        onScroll={handleScroll}
        className="relative flex h-[52svh] snap-x snap-mandatory gap-1.5 overflow-x-auto bg-night outline-none [scrollbar-width:none] focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-inset md:h-[66svh]"
      >
        {photos.map((src, i) => (
          <div
            key={src ?? i}
            className={photos.length === 1 ? "size-full" : "h-full w-[88vw] shrink-0 snap-start md:w-[62vw]"}
            style={i === 0 ? { viewTransitionName: "listing-photo" } : undefined}
          >
            <Photo
              src={src}
              alt={`${name}, photo ${i + 1}`}
              sizes={photos.length === 1 ? "100vw" : "(min-width: 48rem) 62vw, 88vw"}
              preview={i === 0}
              fetchPriority={i === 0 ? "high" : undefined}
            />
          </div>
        ))}
      </div>
      {photos.length > 1 && (
        <div className="on-night absolute right-4 bottom-4 flex items-center rounded-md md:right-6 md:bottom-6">
          <Button variant="ghost" size="icon" onClick={() => show(index - 1)} disabled={index === 0} aria-label="Previous photo">
            <ChevronLeft className="size-5" />
          </Button>
          <span className="min-w-14 text-center font-medium tabular-nums" aria-live="polite">
            {index + 1} of {photos.length}
          </span>
          <Button variant="ghost" size="icon" onClick={() => show(index + 1)} disabled={index === photos.length - 1} aria-label="Next photo">
            <ChevronRight className="size-5" />
          </Button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
