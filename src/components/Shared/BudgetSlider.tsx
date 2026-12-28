import { BUDGETS, shortPrice, type Category } from "@/lib/listings";
import { cn } from "@/lib/utils";

interface BudgetSliderProps {
  category: Category;
  /** "any" or "0-max", as in the listing filters. */
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const BudgetSlider = ({ category, value, onChange, className }: BudgetSliderProps) => {
  const steps = BUDGETS[category];
  const max = Number(value.split("-")[1]);
  const found = steps.findIndex((step) => max && step >= max);
  const index = found === -1 ? steps.length : found;
  const text = index === steps.length ? "Any price" : `Up to ETB ${shortPrice(steps[index])}${category === "rent" ? " a month" : ""}`;

  return (
    <label className={cn("block", className)}>
      <span className="flex justify-between gap-4">
        <span className="font-semibold">Budget</span>
        <span>{text}</span>
      </span>
      <input
        type="range"
        min={0}
        max={steps.length}
        value={index}
        aria-valuetext={text}
        onChange={(e) => {
          const step = steps[Number(e.target.value)];
          onChange(step ? `0-${step}` : "any");
        }}
        className="budget"
        style={{ "--at": `${(index / steps.length) * 100}%` } as React.CSSProperties}
      />
    </label>
  );
};

export default BudgetSlider;
