import { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Option {
  value: string;
  label: string;
}

interface ChoiceProps {
  legend: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

/** Two or three options side by side, with a thumb that slides to the chosen one. */
export const Segmented = ({ legend, options, value, onChange, className }: ChoiceProps) => {
  const name = useId();
  return (
    <fieldset className={cn("flex rounded-lg bg-muted p-1", className)}>
      <legend className="sr-only">{legend}</legend>
      {options.map((o) => (
        <label
          key={o.value}
          className="relative grid h-10 flex-1 cursor-pointer place-items-center rounded-md px-5 font-semibold has-focus-visible:ring-2 has-focus-visible:ring-ring"
        >
          <input
            type="radio"
            name={name}
            checked={o.value === value}
            onChange={() => onChange(o.value)}
            className="sr-only"
          />
          {o.value === value && (
            <motion.span
              layoutId={name}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className="absolute inset-0 rounded-md bg-primary"
            />
          )}
          <span className={cn("relative transition-colors", o.value === value && "text-primary-foreground")}>{o.label}</span>
        </label>
      ))}
    </fieldset>
  );
};

/** A wrapping row of options where one is always chosen. */
export const Chips = ({ legend, options, value, onChange }: ChoiceProps) => {
  const name = useId();
  return (
    <fieldset>
      <legend className="mb-3 font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="press flex h-11 cursor-pointer items-center rounded-md bg-muted px-4 font-medium has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background"
          >
            <input
              type="radio"
              name={name}
              checked={o.value === value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
};
