// React twin of ui/QuantityStepper.astro, interactive. Controlled: the caller owns `value`.
import { Minus, Plus } from "lucide-react";
import { cx } from "./cx";

type Props = { value: number; onChange: (next: number) => void; min?: number; max?: number; label?: string; className?: string };

export default function QuantityStepper({ value, onChange, min = 1, max = 99999, label = "Quantity", className }: Props) {
  return (
    <div className={cx("stepper", className)} role="group" aria-label={label}>
      <button type="button" className="stepper__btn" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
        <Minus size={20} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <span className="stepper__value" aria-live="polite">{value}</span>
      <button type="button" className="stepper__btn" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
        <Plus size={20} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>
  );
}
