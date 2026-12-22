import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Clock } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Chip } from '../../components/common/Chip';
import { ProductCard } from '../../components/product/ProductCard';
import { EmptyState } from '../../components/common/EmptyState';
import { catalogService } from '../../services/catalogService';
import { useAppStore } from '../../store/useAppStore';

const SUGGESTIONS = ['Gildan', 'A4', 'Hooded', 'Polo', 'Canvas Tote', 'Apron'];

export const SearchPage: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const { recentSearches, addRecentSearch, clearRecentSearches } = useAppStore();

  const results = useMemo(
    () => (query.trim() ? catalogService.getProducts({ search: query }) : []),
    [query]
  );

  const matchingCategories = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.trim().toLowerCase();
    return catalogService
      .getCategories()
      .filter((c) => c.name.toLowerCase().includes(q));
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) addRecentSearch(query);
  };

  return (
    <div className="flex flex-col pb-6">
      <TopBar title="Search" showBack showCart />

      <form onSubmit={handleSubmit} className="px-4 pt-3 pb-2">
        <div className="relative">
          <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shirts, brands, or SKUs..."
            aria-label="Search catalog"
            className="w-full min-h-[46px] pl-10 pr-10 text-sm bg-surface text-text border border-border rounded-[12px] focus:border-primary"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 tap-target inline-flex items-center justify-center text-text-secondary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      {!query.trim() ? (
        <div className="px-4 pt-2 flex flex-col gap-5">
          {recentSearches.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xs font-bold uppercase tracking-wide text-text-secondary">
                  Recent searches
                </h2>
                <button
                  type="button"
                  onClick={clearRecentSearches}
                  className="text-xs font-semibold text-accent cursor-pointer"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <Chip key={term} onClick={() => setQuery(term)}>
                    <Clock className="w-3 h-3 mr-1" />
                    {term}
                  </Chip>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wide text-text-secondary mb-2">
              Suggestions
            </h2>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <Chip key={s} onClick={() => { setQuery(s); addRecentSearch(s); }}>
                  {s}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="px-4 pt-2 flex flex-col gap-4">
          {matchingCategories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {matchingCategories.map((c) => (
                <Chip
                  key={c.slug}
                  selected
                  onClick={() => navigate(`/products/${c.slug}`)}
                >
                  {c.name} ({c.count})
                </Chip>
              ))}
            </div>
          )}

          {results.length === 0 ? (
            <EmptyState
              icon={<Search className="w-6 h-6" />}
              title="No matches found"
              description={`No products matched "${query}". Try searching by brand or style number.`}
              actionLabel="Clear search"
              onAction={() => setQuery('')}
            />
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
