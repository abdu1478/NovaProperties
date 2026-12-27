import { cn } from "@/lib/utils";

/** The portico mark with the Meskel star, and the company name. */
const Logo = ({ className }: { className?: string }) => (
  <span className={cn("flex items-center gap-2.5", className)}>
    <svg viewBox="0 0 120 124" className="h-8 w-auto" aria-hidden="true">
      <g fill="currentColor">
        <path d="M60 0 120 30H0Z" />
        <path d="M2 36h116v8H2zM10 50h16v54H10zM52 50h16v54H52zM94 50h16v54H94zM0 110h120v14H0z" />
      </g>
      <path fill="var(--meskel)" d="m60 8 2.6 6.8 7.3.4-5.7 4.6 1.9 7L60 22.900l-6.100 3.900 1.900-7-5.700-4.600 7.300-.4z" />
    </svg>
    <span className="text-lg leading-none font-bold tracking-tight [font-stretch:120%]">
      Nova <span className="font-normal">Properties</span>
    </span>
  </span>
);

export default Logo;
