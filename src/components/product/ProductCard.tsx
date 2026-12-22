import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Palette } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import type { Product } from '../../types';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const navigate = useNavigate();

  return (
    <Card padded={false} className="overflow-hidden flex flex-col h-full">
      <button
        type="button"
        onClick={() => navigate(`/product/${product.id}`)}
        className="text-left flex-1 flex flex-col cursor-pointer group"
      >
        <div className="w-full aspect-square bg-white p-2 flex items-center justify-center overflow-hidden border-b border-border/60">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-3 pb-2 flex-1 flex flex-col gap-1">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-semibold text-text-secondary uppercase tracking-wide">
              {product.brand}
            </span>
            <span className="text-[10px] font-medium text-text-secondary bg-bg px-1.5 py-0.5 rounded">
              #{product.sku}
            </span>
          </div>
          <h3 className="text-xs font-semibold text-text line-clamp-2 leading-snug">
            {product.name}
          </h3>
          <span className="text-[11px] font-semibold text-accent mt-auto pt-1">
            Quote-based pricing
          </span>
        </div>
      </button>
      <div className="px-3 pb-3">
        <Button
          size="sm"
          variant="primary"
          fullWidth
          onClick={() => navigate(`/studio?productId=${product.id}`)}
        >
          <Palette className="w-3.5 h-3.5" />
          Customize
        </Button>
      </div>
    </Card>
  );
};
