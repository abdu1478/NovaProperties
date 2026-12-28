import { useState } from "react";
import { Search } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/choice";
import { ROUTES } from "@/constants/routes";
import { CATEGORIES } from "@/lib/listings";

const HeroSearch = () => {
  const [type, setType] = useState("buy");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const search = String(new FormData(e.currentTarget).get("search")).trim();
    navigate(`${ROUTES.PROPERTIES}?${new URLSearchParams({ type, ...(search && { search }) })}`);
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex w-full max-w-2xl flex-col gap-2 rounded-[1.75rem] bg-background p-2 text-foreground shadow-xl sm:flex-row sm:items-center sm:rounded-full"
    >
      <Segmented legend="Buy or rent" options={CATEGORIES} value={type} onChange={setType} />
      <div className="flex flex-1 items-center gap-2">
        <input
          name="search"
          type="search"
          aria-label="Neighbourhood or type of home"
          placeholder="Bole, villa, office"
          className="h-11 min-w-0 flex-1 rounded-full bg-transparent px-4 text-lg placeholder:text-muted-foreground focus-visible:ring-offset-0"
        />
        <Button type="submit" size="icon" aria-label="Search">
          <Search className="size-5" />
        </Button>
      </div>
    </form>
  );
};

/** The photo falls behind at half speed while the page slides up over it. */
const Hero = () => {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) => v / 2);
  const scale = useTransform(scrollY, [0, 900], [1, 1.12]);
  const opacity = useTransform(scrollY, [0, 420], [1, 0]);

  return (
    <section className="relative -mt-14 flex h-[92svh] min-h-136 items-end overflow-hidden bg-black text-white">
      <motion.img
        src="/hero-1920.webp"
        srcSet="/hero-960.webp 960w, /hero-1920.webp 1920w"
        sizes="100vw"
        width={1920}
        height={1280}
        fetchPriority="high"
        alt="A two-storey house at dusk, its lit living room open to the garden"
        className="absolute inset-0 size-full object-cover"
        style={still ? undefined : { y, scale }}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/45 to-black/5" />
      <motion.div
        className="wrap relative flex flex-col items-center gap-8 pb-28 text-center md:pb-24"
        style={still ? undefined : { opacity }}
      >
        <h1 className="title-xl max-w-3xl">Come home to Addis</h1>
        <HeroSearch />
      </motion.div>
    </section>
  );
};

export default Hero;
