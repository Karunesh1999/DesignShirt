import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { BottomSheet } from '../common/BottomSheet';
import { Button } from '../common/Button';

const EXTENDED_PALETTE = [
  '#142B45', '#1E3A8A', '#2563EB', '#0284C7', '#06B6D4', '#0D9488',
  '#166534', '#23865A', '#16A34A', '#65A30D', '#CA8A04', '#F59E0B',
  '#E96B2C', '#EA580C', '#DC2626', '#B91C1C', '#9F1239', '#DB2777',
  '#7E22CE', '#6D28D9', '#4F46E5', '#171B22', '#4B5563', '#FFFFFF',
];

export interface ColorPickerSheetProps {
  open: boolean;
  onClose: () => void;
  value: string;
  onApply: (hex: string) => void;
}

export const ColorPickerSheet: React.FC<ColorPickerSheetProps> = ({
  open,
  onClose,
  value,
  onApply,
}) => {
  const [draft, setDraft] = useState(value);

  const handleApply = () => {
    const clean = /^#[0-9A-Fa-f]{6}$/.test(draft) ? draft : value;
    onApply(clean);
    onClose();
  };

  return (
    <BottomSheet open={open} onClose={onClose} title="Choose color">
      <div className="flex flex-col gap-4">
        {/* Live Preview & Hex Input */}
        <div className="flex items-center gap-3 p-3 rounded-[12px] bg-bg border border-border">
          <div
            className="w-12 h-12 rounded-[10px] border border-border shrink-0 shadow-xs"
            style={{ backgroundColor: draft }}
          />
          <div className="flex-1 min-w-0">
            <label
              htmlFor="custom-hex-input"
              className="text-[11px] font-semibold text-text-secondary block mb-1"
            >
              Hex color code
            </label>
            <input
              id="custom-hex-input"
              type="text"
              value={draft.toUpperCase()}
              onChange={(e) => {
                const v = e.target.value;
                setDraft(v.startsWith('#') ? v.slice(0, 7) : `#${v.slice(0, 6)}`);
              }}
              placeholder="#142B45"
              className="w-full h-9 px-2.5 text-sm font-mono font-semibold text-primary bg-surface border border-border rounded-[8px] focus:border-primary"
            />
          </div>
        </div>

        {/* Extended Apparel Palette Grid */}
        <div>
          <p className="text-xs font-semibold text-text-secondary mb-2">
            Color palette
          </p>
          <div className="grid grid-cols-6 gap-2">
            {EXTENDED_PALETTE.map((hex) => {
              const isSelected = draft.toUpperCase() === hex.toUpperCase();
              const isLight = hex.toUpperCase() === '#FFFFFF';
              return (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setDraft(hex)}
                  aria-label={`Pick ${hex}`}
                  className={`aspect-square rounded-[10px] flex items-center justify-center transition-transform cursor-pointer ${
                    isLight ? 'border border-border' : ''
                  } ${isSelected ? 'ring-2 ring-accent ring-offset-2 scale-105' : ''}`}
                  style={{ backgroundColor: hex }}
                >
                  {isSelected && (
                    <Check
                      className={`w-4 h-4 ${isLight ? 'text-primary' : 'text-white'}`}
                      strokeWidth={2.75}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <Button variant="accent" fullWidth onClick={handleApply}>
          Apply color
        </Button>
      </div>
    </BottomSheet>
  );
};
