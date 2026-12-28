import { Button } from "@/components/ui/button";
import { Chips, Segmented, type Option } from "@/components/ui/choice";
import { Input } from "@/components/ui/input";
import BudgetSlider from "@/components/Shared/BudgetSlider";
import { CATEGORIES, type ListingFilters } from "@/lib/listings";

const BEDROOMS: Option[] = [{ value: "any", label: "Any" }, ...["1", "2", "3", "4"].map((n) => ({ value: n, label: `${n}+` }))];

const SORTS: Option[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Lowest price" },
  { value: "price-desc", label: "Highest price" },
  { value: "newest", label: "Newest building" },
];

interface FiltersProps {
  filters: ListingFilters;
  onChange: (name: string, value: string) => void;
  /** Left out when nothing is filtered. */
  onClear?: () => void;
}

/** Every choice applies at once. */
const Filters = ({ filters, onChange, onClear }: FiltersProps) => (
  <div className="grid gap-7">
    <Segmented legend="Buy or rent" options={CATEGORIES} value={filters.category} onChange={(v) => onChange("type", v)} />
    <Input
      type="search"
      aria-label="Neighbourhood or type of home"
      placeholder="Bole, villa, office"
      value={filters.search}
      onChange={(e) => onChange("search", e.target.value)}
    />
    <BudgetSlider category={filters.category} value={filters.price} onChange={(v) => onChange("price", v)} />
    <Chips legend="Bedrooms" options={BEDROOMS} value={filters.bedrooms} onChange={(v) => onChange("bedrooms", v)} />
    <Chips legend="Sort by" options={SORTS} value={filters.sort} onChange={(v) => onChange("sort", v)} />
    {onClear && (
      <Button variant="secondary" onClick={onClear} className="justify-self-start">
        Clear filters
      </Button>
    )}
  </div>
);

export default Filters;
