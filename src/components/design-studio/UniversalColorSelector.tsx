import React, { useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { ColorSwatch } from '../product/ColorSwatch';
import {
  getEditableMaterialGroups,
  MATERIAL_GROUP_LABELS,
  type MaterialGroupKey,
} from '../../config/productMaterialMapping';
import type { ColorVariant } from '../../config/productColorVariants';

interface UniversalColorSelectorProps {
  /** Verified SKU-specific available color variants */
  availableColors: ColorVariant[];
  /** Primary selected garment color hex */
  selectedColor: string;
  /** Primary selected garment color name */
  selectedColorName: string;
  /** Model ID for showing independent editable fabric parts (collar, sleeves, straps, etc.) */
  modelId?: string;
  /** Optional independent color overrides per material group */
  partColors?: Partial<Record<MaterialGroupKey, string>>;
  onSelectColor: (hex: string, name: string) => void;
  onSelectPartColor?: (group: MaterialGroupKey, hex: string | null) => void;
  onResetPartColors?: () => void;
  onOpenCustomPicker?: () => void;
}

/**
 * Reusable universal color swatch selector showing ONLY verified available
 * variants for the active SKU, plus optional part-level contrast controls
 * when the 3D model exposes multiple fabric groups.
 */
export const UniversalColorSelector: React.FC<UniversalColorSelectorProps> = ({
  availableColors,
  selectedColor,
  selectedColorName,
  modelId,
  partColors = {},
  onSelectColor,
  onSelectPartColor,
  onResetPartColors,
  onOpenCustomPicker,
}) => {
  const editableGroups: MaterialGroupKey[] = modelId
    ? getEditableMaterialGroups(modelId)
    : ['body'];
  const showPartTabs = Boolean(onSelectPartColor) && editableGroups.length > 1;
  const [activeGroup, setActiveGroup] = useState<MaterialGroupKey>('body');

  const safeActiveGroup = editableGroups.includes(activeGroup)
    ? activeGroup
    : 'body';

  const currentHex =
    safeActiveGroup === 'body'
      ? selectedColor
      : partColors[safeActiveGroup] ?? selectedColor;

  const hasOverrides = Object.keys(partColors).length > 0;

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-primary">
          {showPartTabs
            ? `${MATERIAL_GROUP_LABELS[safeActiveGroup]} Color`
            : 'Garment Color'}
          :{' '}
          <span className="font-normal text-text-secondary">
            {safeActiveGroup === 'body'
              ? selectedColorName
              : partColors[safeActiveGroup]
                ? availableColors.find(
                    (c) =>
                      c.hex.toLowerCase() ===
                      partColors[safeActiveGroup]?.toLowerCase()
                  )?.name ?? partColors[safeActiveGroup]
                : `${selectedColorName} (matches body)`}
          </span>
        </span>
        {hasOverrides && onResetPartColors && (
          <button
            type="button"
            onClick={onResetPartColors}
            className="inline-flex items-center gap-1 text-[10px] font-semibold text-accent hover:underline cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3 h-3" />
            Match all
          </button>
        )}
      </div>

      {showPartTabs && (
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {editableGroups.map((group) => {
            const isActive = group === safeActiveGroup;
            const overrideHex = partColors[group];
            return (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-primary text-white border-primary'
                    : 'bg-bg text-text-secondary border-border hover:border-primary/40'
                }`}
              >
                {overrideHex && (
                  <span
                    className="w-2 h-2 rounded-full border border-white/60 shrink-0"
                    style={{ backgroundColor: overrideHex }}
                  />
                )}
                {MATERIAL_GROUP_LABELS[group]}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-1.5">
        {availableColors
          .filter((c) => c.available)
          .map((c) => (
            <ColorSwatch
              key={c.name}
              name={c.name}
              hex={c.hex}
              selected={c.hex.toLowerCase() === currentHex.toLowerCase()}
              onSelect={() => {
                if (safeActiveGroup === 'body' || !onSelectPartColor) {
                  onSelectColor(c.hex, c.name);
                } else {
                  onSelectPartColor(
                    safeActiveGroup,
                    c.hex.toLowerCase() === selectedColor.toLowerCase()
                      ? null
                      : c.hex
                  );
                }
              }}
            />
          ))}

        {onOpenCustomPicker && safeActiveGroup === 'body' && (
          <button
            type="button"
            onClick={onOpenCustomPicker}
            aria-label="Choose custom garment color"
            className="tap-target inline-flex items-center justify-center rounded-full cursor-pointer shrink-0"
          >
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center border border-border"
              style={{
                background:
                  'conic-gradient(#ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6, #ec4899, #ef4444)',
              }}
            >
              <Plus className="w-3.5 h-3.5 text-white drop-shadow-xs" strokeWidth={2.75} />
            </span>
          </button>
        )}
      </div>
    </div>
  );
};
