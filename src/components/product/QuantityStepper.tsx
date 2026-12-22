import React from 'react';
import { Minus, Plus } from 'lucide-react';

export const QuantityStepper: React.FC<{
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  label?: string;
}> = ({ value, onChange, min = 0, max = 9999, label }) => (
  <div className="inline-flex items-center border border-border rounded-[12px] bg-surface overflow-hidden">
    <button
      type="button"
      onClick={() => value > min && onChange(value - 1)}
      disabled={value <= min}
      aria-label={`Decrease ${label ?? 'quantity'}`}
      className="tap-target inline-flex items-center justify-center text-text hover:bg-bg disabled:opacity-35 cursor-pointer"
    >
      <Minus className="w-4 h-4" />
    </button>
    <input
      type="number"
      inputMode="numeric"
      aria-label={label ?? 'Quantity'}
      value={value}
      onChange={(e) => {
        const v = parseInt(e.target.value, 10);
        onChange(Number.isNaN(v) ? min : Math.max(min, Math.min(max, v)));
      }}
      className="w-12 text-center text-sm font-semibold text-text bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
    />
    <button
      type="button"
      onClick={() => value < max && onChange(value + 1)}
      disabled={value >= max}
      aria-label={`Increase ${label ?? 'quantity'}`}
      className="tap-target inline-flex items-center justify-center text-text hover:bg-bg disabled:opacity-35 cursor-pointer"
    >
      <Plus className="w-4 h-4" />
    </button>
  </div>
);
