import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => (
  <span className={cn("flex items-center gap-2 text-lg leading-none font-bold tracking-tight [font-stretch:125%]", className)}>
    <svg viewBox="0 0 120 124" className="h-5 w-auto" fill="currentColor" aria-hidden="true">
      <path d="M60 0 120 30H0ZM2 36h116v8H2zM10 50h16v54H10zM52 50h16v54H52zM94 50h16v54H94zM0 110h120v14H0z" />
    </svg>
    Nova Properties
  </span>
);

export default Logo;
