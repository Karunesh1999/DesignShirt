import React, { useMemo, useState } from 'react';
import { ChevronDown, Search, Box, Image as ImageIcon, X } from 'lucide-react';
import type { Product } from '../../types';
import { getProductMapping } from '../../data/productModelMapping';

const CATEGORY_TABS = [
  { id: 'all', label: 'All' },
  { id: 't-shirts', label: 'T-Shirts' },
  { id: 'sweatshirts', label: 'Sweatshirts' },
  { id: 'polo-shirts', label: 'Polos' },
  { id: 'sweatpants-shorts', label: 'Pants/Shorts' },
  { id: 'tote-bags', label: 'Totes' },
  { id: 'aprons', label: 'Aprons' },
] as const;

interface ProductSelectorProps {
  products: Product[];
  selectedProduct: Product;
  onSelect: (product: Product) => void;
}

export const ProductSelector: React.FC<ProductSelectorProps> = ({
  products,
  selectedProduct,
  onSelect,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string>('all');

  const selectedMapping = getProductMapping(selectedProduct.id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
      );
    });
  }, [products, query, cat]);

  return (
    <div className="relative px-3 py-2 bg-surface border-b border-border">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[12px] bg-bg border border-border hover:border-primary/40 transition-colors cursor-pointer"
        aria-label="Select product"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            className="w-9 h-9 rounded-[8px] object-cover border border-border bg-white shrink-0"
          />
          <div className="flex flex-col items-start min-w-0 text-left">
            <span className="text-xs font-semibold text-primary truncate max-w-[205px]">
              {selectedProduct.name}
            </span>
            <span className="text-[10px] text-text-secondary inline-flex items-center gap-1.5">
              #{selectedProduct.sku}
              <span
                className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                  selectedMapping?.mode === '3d'
                    ? 'bg-primary text-white'
                    : 'bg-border/70 text-text-secondary'
                }`}
              >
                {selectedMapping?.mode === '3d' ? (
                  <>
                    <Box className="w-2.5 h-2.5" /> 3D
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-2.5 h-2.5" /> 2D
                  </>
                )}
              </span>
            </span>
          </div>
        </div>
        <ChevronDown className="w-4 h-4 text-text-secondary shrink-0" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-0 sm:p-4">
          <div className="w-full max-w-md max-h-[82vh] bg-surface rounded-t-[20px] sm:rounded-[20px] border border-border shadow-xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div>
                <h2 className="text-sm font-bold text-primary">Select Product</h2>
                <p className="text-[11px] text-text-secondary">
                  {products.length} catalog products · 3D &amp; 2D photo mockups
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-full hover:bg-bg text-text-secondary cursor-pointer"
                aria-label="Close product selector"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 border-b border-border space-y-2">
              <div className="relative">
                <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="studio-product-search"
                  name="productSearch"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by product name, brand, or SKU…"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-bg border border-border rounded-[10px]"
                />
              </div>
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                {CATEGORY_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCat(t.id)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer border ${
                      cat === t.id
                        ? 'bg-primary text-white border-primary'
                        : 'bg-bg text-text-secondary border-border'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filtered.map((p) => {
                const map = getProductMapping(p.id);
                const isActive = p.id === selectedProduct.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onSelect(p);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 p-2 rounded-[12px] text-left cursor-pointer border transition-colors ${
                      isActive
                        ? 'bg-primary/5 border-accent'
                        : 'bg-surface border-transparent hover:bg-bg'
                    }`}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-11 h-11 rounded-[8px] object-cover border border-border bg-white shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-primary truncate">
                        {p.name}
                      </p>
                      <p className="text-[10px] text-text-secondary">
                        {p.brand} · #{p.sku}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        map?.mode === '3d'
                          ? 'bg-primary text-white'
                          : 'bg-bg text-text-secondary border border-border'
                      }`}
                    >
                      {map?.mode === '3d' ? '3D' : '2D'}
                    </span>
                  </button>
                );
              })}
              {filtered.length === 0 && (
                <p className="text-center text-xs text-text-secondary py-6">
                  No matching products found.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
