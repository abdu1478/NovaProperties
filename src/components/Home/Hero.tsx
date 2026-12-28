import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Link } from "react-router-dom";
import Block, { BLOCK_SIZE } from "@/components/Home/Block";
import Skyline from "@/components/Home/Skyline";
import { walkIn, type Box } from "@/components/Home/walkIn";
import BudgetSlider from "@/components/Shared/BudgetSlider";
import Photo from "@/components/Shared/Photo";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/choice";
import { ROUTES } from "@/constants/routes";
import { CATEGORIES, factsOf, filterListings, nameOf, NO_FILTERS, plural, rentSuffix, type Category } from "@/lib/listings";
import type { Property } from "@/types/models";
import { formatPrice } from "@/utils/formatPrice";

/** The part of the scroll spent walking. The rest is spent inside, reading. */
const ARRIVAL = 0.7;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const seeThrough = (el: HTMLElement | null, opacity: number) => {
  if (!el) return;
  el.style.opacity = String(opacity);
  // What cannot be seen cannot be pressed or reached with the keyboard either.
  el.style.visibility = opacity === 0 ? "hidden" : "visible";
};

const Hero = ({ listings }: { listings: Property[] }) => {
  const [category, setCategory] = useState<Category>("buy");
  const [price, setPrice] = useState("any");
  const still = useReducedMotion();

  const fits = filterListings(listings, { ...NO_FILTERS, category, price });
  // Both kinds live in the block, so switching between them turns lights on and off.
  const homes = [...listings].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false)).slice(0, BLOCK_SIZE);
  const lead = homes.find((p) => fits.includes(p));

  const scene = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const block = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const roomPhoto = useRef<HTMLDivElement>(null);
  const details = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start start", "end end"] });

  const paint = useCallback(
    (progress: number) => {
      const view = stage.current?.getBoundingClientRect();
      const building = block.current;
      if (!view || !building) return;

      const t = still ? 0 : clamp(progress / ARRIVAL);
      building.style.transform = "none";
      const target = building.querySelector("[data-lead]")?.getBoundingClientRect();
      const inView = (r: DOMRect): Box => ({ x: r.x - view.x, y: r.y - view.y, width: r.width, height: r.height });

      seeThrough(intro.current, target ? 1 - clamp(t / 0.3) : 1);
      if (!target || !room.current || t === 0) {
        seeThrough(room.current, 0);
        return;
      }

      const { opening: o, scale, shift, photo } = walkIn(inView(target), inView(building.getBoundingClientRect()), view, t);
      building.style.transform = `translate(${shift.x}px, ${shift.y}px) scale(${scale})`;
      seeThrough(room.current, 1);
      room.current.style.clipPath = `inset(${o.y}px ${view.width - o.x - o.width}px ${view.height - o.y - o.height}px ${o.x}px)`;
      roomPhoto.current!.style.transform = `translate(${photo.x}px, ${photo.y}px) scale(${photo.scale})`;
      seeThrough(details.current, clamp((t - 0.82) / 0.18));
    },
    [still],
  );

  useMotionValueEvent(scrollYProgress, "change", paint);
  useEffect(() => {
    const repaint = () => paint(scrollYProgress.get());
    repaint();
    window.addEventListener("resize", repaint);
    return () => window.removeEventListener("resize", repaint);
  }, [paint, scrollYProgress, lead]);

  const results = `${ROUTES.PROPERTIES}?${new URLSearchParams({ type: category, ...(price !== "any" && { price }) })}`;

  return (
    <section ref={scene} className="on-night relative" style={{ height: still ? undefined : "280svh" }}>
      <div ref={stage} className="dusk sticky top-14 h-[calc(100svh-3.5rem)] min-h-136 overflow-hidden">
        <Skyline />

        <div
          ref={block}
          className="absolute inset-x-[4%] bottom-12 h-[calc(100%-22rem)] origin-top-left will-change-transform md:inset-x-auto md:right-[5%] md:bottom-0 md:h-[90%] md:w-[46%] lg:max-w-2xl"
        >
          <Block homes={homes} isLit={(p) => fits.includes(p)} lead={lead} />
        </div>

        <div ref={intro} className="relative px-[4%] pt-6 md:w-[46%] md:pt-[8svh] md:pl-[5%]">
          <h1 className="title-xl" style={{ fontSize: "clamp(2.125rem, min(4.6vw, 9svh), 4.5rem)" }}>
            Come home to a lit window
          </h1>
          <p className="mt-4 max-w-md text-lg max-md:hidden">
            Each window is a home in Addis Ababa. Set your budget, and the ones that fit light up.
          </p>
          <div className="mt-5 grid max-w-md gap-3 md:mt-[5svh] md:gap-5">
            <Segmented
              legend="Buy or rent"
              options={CATEGORIES}
              value={category}
              onChange={(value) => {
                setCategory(value as Category);
                setPrice("any");
              }}
            />
            <BudgetSlider category={category} value={price} onChange={setPrice} />
            <Button asChild size="lg" className="max-md:h-12">
              <Link to={results} aria-live="polite">
                {fits.length ? `See ${plural(fits.length, "home")}` : listings.length ? "Nothing at this price yet" : "See the homes"}
              </Link>
            </Button>
          </div>
        </div>

        {lead && !still && (
          <div ref={room} className="invisible absolute inset-0 bg-night">
            <div ref={roomPhoto} className="absolute inset-0 will-change-transform">
              <Photo src={lead.images?.[0]} alt="" sizes="100vw" preview />
            </div>
            <div ref={details} className="invisible absolute inset-x-0 bottom-0 bg-night px-[4%] pt-7 pb-24 md:right-auto md:max-w-xl md:rounded-tr-lg md:px-10 md:pt-10 md:pb-12">
              <h2 className="title-lg">{nameOf(lead)}</h2>
              <p className="price mt-3 text-2xl text-amber">
                {formatPrice(lead.price)}
                {rentSuffix(lead)}
              </p>
              <p className="mt-1 text-lg">{factsOf(lead).join(", ")}</p>
              <Button asChild size="lg" className="mt-6">
                <Link to={ROUTES.PROPERTY_DETAIL.replace(":id", lead._id)} state={{ from: ROUTES.HOME }}>
                  Look around this home
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
