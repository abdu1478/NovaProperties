import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ListingFilters } from "@/lib/listings";
import { formatPrice } from "@/utils/formatPrice";

type Option = { value: string; label: string };

const priceOptions = (steps: number[]): Option[] => [
  { value: "any", label: "Any price" },
  { value: `0-${steps[0]}`, label: `Under ${formatPrice(steps[0])}` },
  ...steps.slice(1).map((max, i) => ({
    value: `${steps[i]}-${max}`,
    label: `${formatPrice(steps[i])} to ${formatPrice(max)}`,
  })),
  { value: `${steps[steps.length - 1]}-0`, label: `Over ${formatPrice(steps[steps.length - 1])}` },
];

const PRICES = {
  buy: priceOptions([7_000_000, 15_000_000, 30_000_000]),
  rent: priceOptions([20_000, 40_000, 80_000]),
};

const BEDROOMS: Option[] = [
  { value: "any", label: "Any" },
  { value: "1", label: "1 or more" },
  { value: "2", label: "2 or more" },
  { value: "3", label: "3 or more" },
  { value: "4", label: "4 or more" },
];

const SORTS: Option[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Lowest price" },
  { value: "price-desc", label: "Highest price" },
  { value: "newest", label: "Newest building" },
];

interface FilterSelectProps {
  id: string;
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
}

const FilterSelect = ({ id, label, value, options, onChange }: FilterSelectProps) => (
  <div className="grid gap-2">
    <Label htmlFor={id}>{label}</Label>
    <Select value={options.some((o) => o.value === value) ? value : options[0].value} onValueChange={onChange}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

interface FilterControlsProps {
  filters: ListingFilters;
  onChange: (name: string, value: string) => void;
}

const FilterControls = ({ filters, onChange }: FilterControlsProps) => (
  <div className="my-10 border-y py-6">
    <div className="mb-6 flex gap-2" role="group" aria-label="Buy or rent">
      {(["buy", "rent"] as const).map((type) => (
        <Button
          key={type}
          variant={filters.category === type ? "default" : "outline"}
          aria-pressed={filters.category === type}
          onClick={() => onChange("type", type)}
        >
          {type === "buy" ? "Buy" : "Rent"}
        </Button>
      ))}
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.4fr_1fr_1fr]">
      <div className="grid gap-2">
        <Label htmlFor="search">Neighbourhood or type</Label>
        <Input
          id="search"
          type="search"
          placeholder="Bole, villa, office"
          value={filters.search}
          onChange={(e) => onChange("search", e.target.value)}
        />
      </div>
      <FilterSelect id="price" label="Price" value={filters.price} options={PRICES[filters.category]} onChange={(v) => onChange("price", v)} />
      <FilterSelect id="bedrooms" label="Bedrooms" value={filters.bedrooms} options={BEDROOMS} onChange={(v) => onChange("bedrooms", v)} />
      <FilterSelect id="sort" label="Sort by" value={filters.sort} options={SORTS} onChange={(v) => onChange("sort", v)} />
    </div>
  </div>
);

export default FilterControls;
