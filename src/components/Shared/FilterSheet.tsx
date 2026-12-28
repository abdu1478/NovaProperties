import { Button } from "@/components/ui/button";
import { Chips, type Option } from "@/components/ui/choice";
import { Sheet } from "@/components/ui/sheet";
import type { ListingFilters } from "@/lib/listings";

const short = (n: number) => (n >= 1_000_000 ? `${n / 1_000_000}M` : `${n / 1000}K`);

const priceOptions = (steps: number[]): Option[] => [
  { value: "any", label: "Any" },
  { value: `0-${steps[0]}`, label: `Under ${short(steps[0])}` },
  ...steps.slice(1).map((max, i) => ({ value: `${steps[i]}-${max}`, label: `${short(steps[i])} to ${short(max)}` })),
  { value: `${steps[steps.length - 1]}-0`, label: `Over ${short(steps[steps.length - 1])}` },
];

const PRICES = {
  buy: priceOptions([7_000_000, 15_000_000, 30_000_000]),
  rent: priceOptions([20_000, 40_000, 80_000]),
};

const BEDROOMS: Option[] = [
  { value: "any", label: "Any" },
  ...["1", "2", "3", "4"].map((n) => ({ value: n, label: `${n} or more` })),
];

const SORTS: Option[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Lowest price" },
  { value: "price-desc", label: "Highest price" },
  { value: "newest", label: "Newest building" },
];

interface FilterSheetProps {
  open: boolean;
  onClose: () => void;
  filters: ListingFilters;
  onChange: (name: string, value: string) => void;
  onClear: () => void;
  count: number;
}

/** Every choice applies at once, and the button says how many homes are left. */
const FilterSheet = ({ open, onClose, filters, onChange, onClear, count }: FilterSheetProps) => (
  <Sheet open={open} onClose={onClose} title="Filters">
    <div className="grid gap-8">
      <Chips
        legend={filters.category === "rent" ? "Price in ETB, a month" : "Price in ETB"}
        options={PRICES[filters.category]}
        value={filters.price}
        onChange={(v) => onChange("price", v)}
      />
      <Chips legend="Bedrooms" options={BEDROOMS} value={filters.bedrooms} onChange={(v) => onChange("bedrooms", v)} />
      <Chips legend="Sort by" options={SORTS} value={filters.sort} onChange={(v) => onChange("sort", v)} />
      <div className="flex gap-3">
        <Button variant="secondary" size="lg" onClick={onClear}>
          Clear
        </Button>
        <Button size="lg" className="flex-1" onClick={onClose}>
          Show {count} {count === 1 ? "home" : "homes"}
        </Button>
      </div>
    </div>
  </Sheet>
);

export default FilterSheet;
