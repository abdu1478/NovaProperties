import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Link } from "react-router-dom";
import Photo from "@/components/Shared/Photo";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { areaOf, factsOf, formatArea, rentSuffix } from "@/lib/listings";
import type { Property } from "@/types/models";
import { formatPrice } from "@/utils/formatPrice";

const sentences = (words: string[]) => words.map((w) => `${w}.`).join(" ");

const scenesFor = (p: Property) => [
  { title: `${p.type} in ${areaOf(p)}`, text: formatPrice(p.price) + rentSuffix(p) },
  { title: formatArea(p.area), text: [...factsOf(p).slice(0, -1), ...(p.yearBuilt ? [`built in ${p.yearBuilt}`] : [])].join(", ") },
  ...(p.features?.length ? [{ title: sentences(p.features.slice(0, 2)), text: sentences(p.features.slice(2)) }] : []),
];

interface SceneProps {
  index: number;
  count: number;
  progress: MotionValue<number>;
  children: React.ReactNode;
  className?: string;
}

/** Fades in for its share of the scroll. The first is there from the start and the last stays. */
const Scene = ({ index, count, progress, children, className }: SceneProps) => {
  const start = index / count;
  const end = (index + 1) / count;
  const fade = 0.06;
  const opacity = useTransform(progress, (v) => {
    const shown = index === 0 ? 1 : (v - start + fade) / fade;
    const gone = index === count - 1 ? 0 : (v - end + fade) / fade;
    return Math.min(1, Math.max(0, shown)) - Math.min(1, Math.max(0, gone));
  });
  return (
    <motion.div style={{ opacity }} className={className}>
      {children}
    </motion.div>
  );
};

/** One home, told in a few scenes as you scroll. */
const HomeStory = ({ property }: { property: Property }) => {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const images = property.images ?? [];
  const scenes = still ? scenesFor(property).slice(0, 1) : scenesFor(property);

  return (
    <section
      ref={ref}
      aria-label="A home to look at first"
      className="bg-black text-white"
      style={{ height: `${scenes.length * 100}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div className="absolute inset-0" style={still ? undefined : { scale }}>
          {scenes.map(({ title }, i) => (
            <Scene key={title} index={i} count={scenes.length} progress={scrollYProgress} className="absolute inset-0">
              <Photo src={images[i % images.length]} alt="" />
            </Scene>
          ))}
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-black/10" />
        <div className="wrap relative flex h-full flex-col justify-end gap-8 pb-28 md:pb-20">
          <div className="grid">
            {scenes.map(({ title, text }, i) => (
              <Scene key={title} index={i} count={scenes.length} progress={scrollYProgress} className="col-start-1 row-start-1 self-end">
                <h2 className="title-xl max-w-4xl">{title}</h2>
                <p className="mt-4 text-xl text-white/85 md:text-2xl">{text}</p>
              </Scene>
            ))}
          </div>
          <Button asChild size="lg" className="self-start bg-white text-black hover:bg-white/90">
            <Link to={ROUTES.PROPERTY_DETAIL.replace(":id", property._id)}>See this home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HomeStory;
