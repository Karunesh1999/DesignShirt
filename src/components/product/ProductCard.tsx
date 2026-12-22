import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Palette } from 'lucide-react';
import { Card } from '../common/Card';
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
        <div className="w-full aspect-[4/3.6] bg-white p-1.5 flex items-center justify-center overflow-hidden border-b border-border/60">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="px-2.5 pt-2 pb-1.5 flex-1 flex flex-col gap-0.5">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-wide truncate">
              {product.brand}
            </span>
            <span className="text-[9px] font-medium text-text-secondary bg-bg px-1 py-0.5 rounded shrink-0">
              #{product.sku}
            </span>
          </div>
          <h3 className="text-[11px] font-semibold text-text line-clamp-2 leading-tight">
            {product.name}
          </h3>
          <span className="text-[10px] font-semibold text-accent mt-auto pt-0.5">
            Quote-based
          </span>
        </div>
      </button>
      <div className="px-2.5 pb-2.5">
        <button
          type="button"
          onClick={() => navigate(`/studio?productId=${product.id}`)}
          className="w-full h-8 rounded-[9px] bg-primary hover:bg-secondary text-white text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Palette className="w-3 h-3" />
          Customize
        </button>
      </div>
    </Card>
  );
};
