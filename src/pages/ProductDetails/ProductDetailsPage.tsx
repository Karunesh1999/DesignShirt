import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Check, Palette, Plus, Shirt } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Chip } from '../../components/common/Chip';
import { EmptyState } from '../../components/common/EmptyState';
import { ColorSwatch } from '../../components/product/ColorSwatch';
import { ColorPickerSheet } from '../../components/product/ColorPickerSheet';
import { QuantityStepper } from '../../components/product/QuantityStepper';
import { catalogService } from '../../services/catalogService';
import { useAppStore } from '../../store/useAppStore';
import { useDesignStudioStore } from '../../store/designStudioStore';
import type { PrintLocation } from '../../types';

const PRINT_LOCATIONS: { id: PrintLocation; label: string }[] = [
  { id: 'front', label: 'Front' },
  { id: 'back', label: 'Back' },
  { id: 'left-chest', label: 'Left Chest' },
  { id: 'sleeve', label: 'Sleeve' },
];

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const addToCart = useAppStore((s) => s.addToCart);

  const product = id ? catalogService.getProductById(id) : undefined;
  const selectStudioProduct = useDesignStudioStore((s) => s.selectProduct);
  const selectStudioColor = useDesignStudioStore((s) => s.selectColor);
  const selectStudioSize = useDesignStudioStore((s) => s.selectSize);

  const [colorIdx, setColorIdx] = useState(0);
  const [customColorHex, setCustomColorHex] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<string[]>(
    product ? [product.sizes[0]] : []
  );
  const [quantities, setQuantities] = useState<Record<string, number>>(
    product ? { [product.sizes[0]]: 12 } : {}
  );
  const [locations, setLocations] = useState<PrintLocation[]>(['front']);
  const [added, setAdded] = useState(false);

  const totalQty = useMemo(
    () => Object.values(quantities).reduce((s, q) => s + (q || 0), 0),
    [quantities]
  );

  if (!product) {
    return (
      <div className="flex flex-col">
        <TopBar title="Product not found" showBack showCart />
        <div className="p-4">
          <EmptyState
            icon={<Shirt className="w-6 h-6" />}
            title="Product not found"
            description="We could not locate that apparel item."
            actionLabel="Browse categories"
            onAction={() => navigate('/categories')}
          />
        </div>
      </div>
    );
  }

  const activeColor = customColorHex
    ? { name: `Custom (${customColorHex.toUpperCase()})`, hex: customColorHex }
    : product.colors[colorIdx] ?? product.colors[0];

  const toggleSize = (sz: string) => {
    setSelectedSizes((prev) => {
      if (prev.includes(sz)) {
        setQuantities((q) => {
          const copy = { ...q };
          delete copy[sz];
          return copy;
        });
        return prev.filter((x) => x !== sz);
      }
      setQuantities((q) => ({ ...q, [sz]: q[sz] ?? 1 }));
      return [...prev, sz];
    });
  };

  const toggleLoc = (loc: PrintLocation) => {
    setLocations((prev) =>
      prev.includes(loc) ? prev.filter((x) => x !== loc) : [...prev, loc]
    );
  };

  const handleAdd = () => {
    if (totalQty <= 0) return;
    addToCart({
      id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      image: product.image,
      colorName: activeColor.name,
      colorHex: activeColor.hex,
      sizeQuantities: quantities,
      totalQuantity: totalQty,
      printLocations: locations.length > 0 ? locations : ['front'],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="flex flex-col pb-12">
      <TopBar title={product.brand} showBack showCart />

      {/* Product Photograph */}
      <div className="bg-surface border-b border-border p-6 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-64 h-64 object-contain"
        />
      </div>

      <div className="p-4 flex flex-col gap-2.5">
        <div>
          <div className="flex items-center justify-between text-xs text-text-secondary mb-1">
            <span className="font-semibold text-primary">{product.brand}</span>
            <span>SKU #{product.sku}</span>
          </div>
          <h1 className="text-xl font-bold text-primary leading-snug">
            {product.name}
          </h1>
          <p className="text-xs font-semibold text-accent mt-1">
            Custom quote pricing • Free setup &amp; free art design
          </p>
        </div>

        <Card>
          <h2 className="text-sm font-bold text-primary mb-2">Specifications</h2>
          <ul className="space-y-1.5">
            {product.specs.map((spec) => (
              <li
                key={spec}
                className="text-xs text-text-secondary flex items-start gap-2"
              >
                <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-3">
          <div className="flex items-center justify-between mb-1.5">
            <h2 className="text-xs font-bold text-primary">Preferred color</h2>
            <span className="text-[11px] text-text-secondary">{activeColor.name}</span>
          </div>
          <div className="flex items-center justify-between gap-0.5 overflow-x-auto no-scrollbar">
            {product.colors.map((c, i) => (
              <ColorSwatch
                key={c.name}
                name={c.name}
                hex={c.hex}
                selected={!customColorHex && i === colorIdx}
                onSelect={() => {
                  setCustomColorHex(null);
                  setColorIdx(i);
                }}
              />
            ))}
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              title="Choose any color"
              aria-label="Choose custom color from palette"
              className="tap-target inline-flex items-center justify-center rounded-full cursor-pointer shrink-0"
            >
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center border border-border transition-transform ${
                  customColorHex ? 'ring-2 ring-accent ring-offset-2 scale-105' : ''
                }`}
                style={{
                  background: customColorHex
                    ? customColorHex
                    : 'conic-gradient(#ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6, #ec4899, #ef4444)',
                }}
              >
                <Plus className="w-3.5 h-3.5 text-white drop-shadow-xs" strokeWidth={2.75} />
              </span>
            </button>
          </div>
        </Card>

        <ColorPickerSheet
          open={pickerOpen}
          onClose={() => setPickerOpen(false)}
          value={customColorHex ?? activeColor.hex}
          onApply={(hex) => setCustomColorHex(hex)}
        />

        <Card className="p-3">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-bold text-primary">Sizes &amp; quantities</h2>
            <span className="text-[11px] font-bold text-accent">
              Total: {totalQty} pcs
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {product.sizes.map((sz) => (
              <Chip
                key={sz}
                selected={selectedSizes.includes(sz)}
                onClick={() => toggleSize(sz)}
                className="min-h-[32px] px-3 text-[11px]"
              >
                {sz}
              </Chip>
            ))}
          </div>
          {selectedSizes.length > 0 && (
            <div className="divide-y divide-border border-t border-border pt-1">
              {selectedSizes.map((sz) => (
                <div key={sz} className="flex items-center justify-between py-1.5">
                  <span className="text-xs font-semibold text-text">Size {sz}</span>
                  <QuantityStepper
                    label={`size ${sz}`}
                    value={quantities[sz] ?? 0}
                    onChange={(v) => setQuantities((p) => ({ ...p, [sz]: v }))}
                  />
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-3">
          <h2 className="text-xs font-bold text-primary mb-2">Print locations</h2>
          <div className="flex flex-wrap gap-1.5">
            {PRINT_LOCATIONS.map((loc) => (
              <Chip
                key={loc.id}
                selected={locations.includes(loc.id)}
                onClick={() => toggleLoc(loc.id)}
                className="min-h-[32px] px-2.5 text-[11px]"
              >
                {loc.label}
              </Chip>
            ))}
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-2.5 pt-1">
          <Button
            variant="outline"
            className="flex-1 bg-surface"
            onClick={() => {
              selectStudioProduct(product.id, activeColor.hex);
              selectStudioColor(activeColor.hex, activeColor.name);
              if (selectedSizes[0]) {
                selectStudioSize(selectedSizes[0]);
              }
              navigate(
                `/studio?productId=${product.id}&color=${encodeURIComponent(
                  activeColor.hex
                )}`
              );
            }}
          >
            <Palette className="w-4 h-4 text-accent" />
            Customize
          </Button>
          <Button
            variant="accent"
            className="flex-1"
            disabled={totalQty <= 0}
            onClick={handleAdd}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                Added!
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Add to quote
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
