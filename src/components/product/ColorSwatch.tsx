import React from 'react';
import { Check } from 'lucide-react';

export const ColorSwatch: React.FC<{
  name: string;
  hex: string;
  selected?: boolean;
  onSelect: () => void;
}> = ({ name, hex, selected = false, onSelect }) => {
  const isLight = ['#FFFFFF', '#F7F8FA', '#F3F4F6'].includes(hex.toUpperCase());
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Color ${name}`}
      aria-pressed={selected}
      title={name}
      className="tap-target inline-flex items-center justify-center rounded-full cursor-pointer"
    >
      <span
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
          selected ? 'ring-2 ring-accent ring-offset-2 scale-105' : ''
        } ${isLight ? 'border border-border' : ''}`}
        style={{ backgroundColor: hex }}
      >
        {selected && (
          <Check
            className={`w-4 h-4 ${isLight ? 'text-text' : 'text-white'}`}
            strokeWidth={2.5}
          />
        )}
      </span>
    </button>
  );
};
