import React from 'react';
import { Chip } from '../common/Chip';
import { UniversalColorSelector } from './UniversalColorSelector';
import type { ColorVariant } from '../../config/productColorVariants';
import type { MaterialGroupKey } from '../../config/productMaterialMapping';

interface ProductVariantSelectorProps {
  availableColors: ColorVariant[];
  selectedColor: string;
  selectedColorName: string;
  sizes: string[];
  selectedSize: string;
  modelId?: string;
  partColors?: Partial<Record<MaterialGroupKey, string>>;
  onSelectColor: (hex: string, name: string) => void;
  onSelectSize: (size: string) => void;
  onSelectPartColor?: (group: MaterialGroupKey, hex: string | null) => void;
  onResetPartColors?: () => void;
}

/**
 * Reusable synchronized product variant selector combining verified
 * SKU colour swatches with available garment sizes.
 */
export const ProductVariantSelector: React.FC<ProductVariantSelectorProps> = ({
  availableColors,
  selectedColor,
  selectedColorName,
  sizes,
  selectedSize,
  modelId,
  partColors,
  onSelectColor,
  onSelectSize,
  onSelectPartColor,
  onResetPartColors,
}) => {
  return (
    <div className="flex flex-col gap-3">
      <UniversalColorSelector
        availableColors={availableColors}
        selectedColor={selectedColor}
        selectedColorName={selectedColorName}
        modelId={modelId}
        partColors={partColors}
        onSelectColor={onSelectColor}
        onSelectPartColor={onSelectPartColor}
        onResetPartColors={onResetPartColors}
      />

      {sizes.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-semibold text-primary">
            Size: <span className="font-normal text-text-secondary">{selectedSize}</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {sizes.map((sz) => (
              <Chip
                key={sz}
                selected={sz === selectedSize}
                onClick={() => onSelectSize(sz)}
                className="min-h-[32px] px-3 text-[11px]"
              >
                {sz}
              </Chip>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
