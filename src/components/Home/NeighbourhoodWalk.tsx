import { useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import PropertyCard from "@/components/Shared/PropertyCard";
import { ROUTES } from "@/constants/routes";
import { useAllProperties } from "@/hooks/queries";
import { MAP, project, walkOrder, type Neighbourhood } from "@/lib/neighbourhoods";
import { cn } from "@/lib/utils";

// Landmarks that make the map readable: the Entoto ridge and the airport runway.
const ridge = [
  [9.083, 38.672], [9.09, 38.7], [9.082, 38.722], [9.092, 38.748], [9.086, 38.775],
  [9.094, 38.802], [9.083, 38.83], [9.088, 38.862], [9.078, 38.9],
].map(([lat, lng]) => project(lat, lng));
const runway = [project(8.972, 38.782), project(8.982, 38.815)];

const toPath = (points: { x: number; y: number }[]) =>
  points.map(({ x, y }, i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

/** How far along the whole route each stop is, from 0 to 1. */
const distances = (route: Neighbourhood[]) => {
  const total = [0];
  for (let i = 1; i < route.length; i++) {
    total.push(total[i - 1] + Math.hypot(route[i].x - route[i - 1].x, route[i].y - route[i - 1].y));
  }
  return total.map((d) => d / total[total.length - 1]);
};

const Walk = ({ route }: { route: Neighbourhood[] }) => {
  const stopsRef = useRef<HTMLOListElement>(null);
  const still = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: stopsRef, offset: ["start center", "end center"] });
  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setActive(Math.min(route.length - 1, Math.floor(p * route.length))),
  );

  // Each stop takes an equal share of the scroll; the line reaches it at the middle of its share.
  const middles = route.map((_, i) => (i + 0.5) / route.length);
  const drawn = useTransform(scrollYProgress, middles, distances(route));
  const pathLength = useSpring(drawn, { stiffness: 120, damping: 28 });

  return (
    <section className="bg-eucalyptus text-on-dark">
      <div className="wrap lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="sticky top-16 z-20 -mx-4 self-start bg-eucalyptus px-4 pt-6 pb-3 lg:mx-0 lg:flex lg:h-[calc(100svh-4rem)] lg:flex-col lg:justify-center lg:px-0">
          <h2 className="title-lg max-w-md max-lg:text-xl">Walk the city, home by home</h2>
          <svg
            viewBox={`0 0 ${MAP.width} ${MAP.height}`}
            className="mt-4 w-full max-lg:max-h-[30svh] lg:mt-8"
            role="img"
            aria-label={`Map of Addis Ababa with homes in ${route.map((n) => n.name).join(", ")}`}
          >
            <g fill="none" stroke="var(--on-dark-muted)" strokeLinejoin="round">
              <path d={toPath(ridge)} strokeWidth="0.6" />
              <path d={toPath(ridge.map(({ x, y }) => ({ x, y: y + 5 })))} strokeWidth="0.4" opacity="0.6" />
              <path d={toPath(runway)} strokeWidth="2" opacity="0.5" />
              <path d={toPath(route)} strokeWidth="0.6" strokeDasharray="1.5 2.5" opacity="0.7" />
            </g>
            <g fill="var(--on-dark-muted)" fontSize="5">
              <text x="4" y="8">Entoto hills</text>
              <text x={runway[1].x + 4} y={runway[1].y + 2}>Airport</text>
            </g>
            <motion.path
              d={toPath(route)}
              fill="none"
              stroke="var(--meskel)"
              strokeWidth="1.6"
              strokeLinejoin="round"
              strokeLinecap="round"
              style={{ pathLength: still ? drawn : pathLength }}
            />
            {route.map((n, i) => {
              const current = i === active;
              const leftSide = n.x > MAP.width - 45;
              return (
                <a key={n.slug} href={`#area-${n.slug}`} aria-label={n.name}>
                  <circle cx={n.x} cy={n.y} r="9" fill="transparent" />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={current ? 4 : 2.4}
                    fill={i <= active ? "var(--meskel)" : "var(--eucalyptus)"}
                    stroke={i <= active ? "var(--meskel)" : "var(--on-dark)"}
                    className="transition-all duration-300"
                  />
                  <text
                    x={leftSide ? n.x - 7 : n.x + 7}
                    y={n.y + 2.4}
                    textAnchor={leftSide ? "end" : "start"}
                    fontSize={current ? 8.5 : 6.5}
                    fontWeight={current ? 700 : 450}
                    fill={current ? "var(--meskel)" : "var(--on-dark)"}
                    stroke="var(--eucalyptus)"
                    strokeWidth="2.5"
                    paintOrder="stroke"
                    className={cn("transition-all duration-300", !current && "max-lg:opacity-0")}
                  >
                    {n.name}
                  </text>
                </a>
              );
            })}
          </svg>
        </div>

        <ol ref={stopsRef}>
          {route.map((n) => (
            <li
              key={n.slug}
              id={`area-${n.slug}`}
              className="flex min-h-[62svh] scroll-mt-[45svh] flex-col justify-center py-8 lg:min-h-[88svh] lg:scroll-mt-20"
            >
              <div className="mb-5 flex items-baseline justify-between gap-4">
                <h3 className="text-3xl lg:text-4xl">{n.name}</h3>
                <Link
                  to={`${ROUTES.PROPERTIES}?type=${n.listings[0].category === "Rent" ? "rent" : "buy"}&search=${encodeURIComponent(n.listings[0].location.split(",")[0])}`}
                  className="shrink-0 underline decoration-meskel decoration-2 underline-offset-4"
                >
                  {n.listings.length} {n.listings.length === 1 ? "listing" : "listings"}
                </Link>
              </div>
              <PropertyCard property={n.listings[0]} onDark />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const NeighbourhoodWalk = () => {
  const { data } = useAllProperties();
  const route = useMemo(() => walkOrder(data?.data ?? []), [data]);
  // With fewer than three places there is no route worth drawing.
  return route.length < 3 ? null : <Walk route={route} />;
};

export default NeighbourhoodWalk;
