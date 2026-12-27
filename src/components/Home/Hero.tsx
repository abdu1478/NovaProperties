import { useRef, useState } from "react";
import { Search } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import type { Category } from "@/lib/listings";
import { cn } from "@/lib/utils";

const CATEGORIES: { value: Category; label: string }[] = [
  { value: "buy", label: "Buy" },
  { value: "rent", label: "Rent" },
];

const HeroSearch = () => {
  const [type, setType] = useState<Category>("buy");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const search = String(new FormData(e.currentTarget).get("search")).trim();
    const params = new URLSearchParams({ type, ...(search && { search }) });
    navigate(`${ROUTES.PROPERTIES}?${params}`);
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="w-full max-w-xl">
      <fieldset className="flex gap-6">
        <legend className="sr-only">Buy or rent</legend>
        {CATEGORIES.map(({ value, label }) => (
          <label
            key={value}
            className={cn(
              "cursor-pointer border-b-3 border-transparent pb-1.5 text-lg font-semibold text-muted-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring",
              type === value && "border-meskel text-foreground",
            )}
          >
            <input
              type="radio"
              name="type"
              value={value}
              checked={type === value}
              onChange={() => setType(value)}
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-input bg-card p-1.5 pl-4 focus-within:ring-2 focus-within:ring-ring">
        <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <input
          name="search"
          type="search"
          aria-label="Neighbourhood or type of home"
          placeholder="Bole, villa, office"
          className="h-11 min-w-0 flex-1 bg-transparent text-lg placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <Button type="submit" size="lg" className="max-sm:px-4">
          Search
        </Button>
      </div>
    </form>
  );
};

/** The photo starts as a framed window and opens to the full screen as you scroll. */
const OpeningPhoto = () => {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const inset = useTransform(scrollYProgress, [0.25, 0.85], [7, 0]);
  const radius = useTransform(scrollYProgress, [0.25, 0.85], [16, 0]);
  const clipPath = useTransform(() => `inset(${inset.get()}% ${inset.get()}% ${inset.get()}% ${inset.get()}% round ${radius.get()}px)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);

  return (
    <div ref={ref} className={still ? undefined : "h-[135vh]"}>
      <motion.div
        className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden"
        style={still ? undefined : { clipPath }}
      >
        <motion.img
          src="/hero-1920.webp"
          srcSet="/hero-960.webp 960w, /hero-1920.webp 1920w"
          sizes="100vw"
          width={1920}
          height={1280}
          fetchPriority="high"
          alt="A two-storey house at dusk, its lit living room open to the garden"
          className="size-full object-cover"
          style={still ? undefined : { scale }}
        />
      </motion.div>
    </div>
  );
};

const Hero = () => (
  <section>
    <div className="wrap grid grid-cols-1 items-end gap-10 pt-14 pb-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pt-20">
      <h1 className="title-xl max-w-3xl">Find a home in Addis, one neighbourhood at a time</h1>
      <HeroSearch />
    </div>
    <OpeningPhoto />
  </section>
);

export default Hero;
