import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowUpDown, Search, Shirt } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Chip } from '../../components/common/Chip';
import { ProductCard } from '../../components/product/ProductCard';
import { EmptyState } from '../../components/common/EmptyState';
import { catalogService } from '../../services/catalogService';
import type { CategorySlug } from '../../types';

export const ProductListPage: React.FC = () => {
  const { category } = useParams<{ category?: string }>();
  const navigate = useNavigate();

  const activeCategory = (category as CategorySlug | undefined) ?? 'all';
  const catInfo = catalogService.getCategory(activeCategory);
  const categories = catalogService.getCategories();

  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('All');
  const [sort, setSort] = useState<'name-asc' | 'name-desc'>('name-asc');

  const brands = useMemo(
    () => catalogService.getBrands(activeCategory),
    [activeCategory]
  );

  const products = useMemo(
    () =>
      catalogService.getProducts({
        category: activeCategory,
        search,
        brand,
        sort,
      }),
    [activeCategory, search, brand, sort]
  );

  return (
    <div className="flex flex-col pb-6">
      <TopBar
        title={catInfo ? catInfo.name : 'All apparel'}
        showBack
        showCart
      />

      {/* Search & Sort */}
      <div className="px-4 pt-3 pb-2 flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by name or SKU..."
            aria-label="Filter products"
            className="w-full min-h-[44px] pl-9 pr-3 text-sm bg-surface text-text border border-border rounded-[12px] focus:border-primary"
          />
        </div>
        <button
          type="button"
          onClick={() => setSort((s) => (s === 'name-asc' ? 'name-desc' : 'name-asc'))}
          aria-label="Sort products"
          className="tap-target px-3 bg-surface border border-border rounded-[12px] inline-flex items-center gap-1.5 text-xs font-semibold text-primary cursor-pointer"
        >
          <ArrowUpDown className="w-4 h-4 text-accent" />
          {sort === 'name-asc' ? 'A–Z' : 'Z–A'}
        </button>
      </div>

      {/* Category Chips */}
      <div className="flex gap-2 overflow-x-auto px-4 py-1.5 no-scrollbar">
        <Chip
          selected={activeCategory === 'all'}
          onClick={() => {
            setBrand('All');
            navigate('/products');
          }}
        >
          All ({catalogService.getProducts().length})
        </Chip>
        {categories.map((c) => (
          <Chip
            key={c.slug}
            selected={activeCategory === c.slug}
            onClick={() => {
              setBrand('All');
              navigate(`/products/${c.slug}`);
            }}
          >
            {c.name}
          </Chip>
        ))}
      </div>

      {/* Brand Filter Chips */}
      {brands.length > 2 && (
        <div className="flex gap-2 overflow-x-auto px-4 py-1.5 no-scrollbar">
          {brands.map((b) => (
            <Chip
              key={b}
              selected={brand === b}
              onClick={() => setBrand(b)}
              className="min-h-[32px] px-3 text-[11px]"
            >
              {b}
            </Chip>
          ))}
        </div>
      )}

      {/* Results Count */}
      <div className="px-4 pt-2 pb-1">
        <p className="text-xs text-text-secondary">
          Showing {products.length} {products.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      {/* Grid */}
      <div className="px-4 pt-1">
        {products.length === 0 ? (
          <EmptyState
            icon={<Shirt className="w-6 h-6" />}
            title="No matching products"
            description="Try adjusting your search or clearing the brand filter."
            actionLabel="Reset filters"
            onAction={() => {
              setSearch('');
              setBrand('All');
            }}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
