import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Edit3,
  Phone,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { useAppStore } from '../../store/useAppStore';
import { BRAND_INFO } from '../../utils/brand';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, duplicateCartItem, removeCartItem } = useAppStore();

  return (
    <div className="flex flex-col pb-6">
      <TopBar title="Quote cart" />
      <div className="p-4 flex flex-col gap-3">
        {cart.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="w-6 h-6" />}
            title="Your quote cart is empty"
            description="Add apparel from the catalog or customize a style in the Design Studio."
            actionLabel="Explore categories"
            onAction={() => navigate('/categories')}
          />
        ) : (
          <>
            <Card className="p-3 bg-primary/5 border-primary/15 flex items-center justify-around">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Free Setup
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Sparkles className="w-4 h-4 text-accent" />
                Free Custom Art
              </span>
            </Card>

            {cart.map((item) => {
              const sizes = Object.entries(item.sizeQuantities)
                .filter(([, q]) => q > 0)
                .map(([s, q]) => `${s}: ${q}`)
                .join(', ');
              return (
                <Card key={item.id} className="p-3.5 flex flex-col gap-3">
                  <div className="flex gap-3">
                    <img
                      src={item.designThumbnail || item.image}
                      alt={item.productName}
                      className="w-20 h-20 rounded-[12px] bg-bg border border-border object-contain p-1 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-semibold text-text-secondary">
                        SKU #{item.sku}
                      </p>
                      <h2 className="text-sm font-bold text-primary leading-snug">
                        {item.productName}
                      </h2>
                      <p className="text-xs text-text-secondary mt-0.5 flex items-center gap-1.5">
                        <span
                          className="w-3 h-3 rounded-full border border-border inline-block"
                          style={{ backgroundColor: item.colorHex }}
                        />
                        {item.colorName}
                      </p>
                      <p className="text-xs text-text-secondary mt-0.5">
                        {sizes || 'Sizes TBD'} • {item.totalQuantity} pcs
                      </p>
                      <p className="text-[11px] text-accent font-semibold mt-0.5">
                        Print: {item.printLocations.join(', ')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-1 border-t border-border pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        item.designId
                          ? navigate(`/studio?productId=${item.productId}&designId=${item.designId}`)
                          : navigate(`/product/${item.productId}`)
                      }
                      className="tap-target px-2.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:bg-bg rounded-[8px] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => duplicateCartItem(item.id)}
                      className="tap-target px-2.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:bg-bg rounded-[8px] cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Duplicate
                    </button>
                    <button
                      type="button"
                      onClick={() => removeCartItem(item.id)}
                      className="tap-target px-2.5 inline-flex items-center gap-1 text-xs font-semibold text-error hover:bg-bg rounded-[8px] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </div>
                </Card>
              );
            })}

            <div className="flex flex-col gap-2 pt-1">
              <Button variant="accent" size="lg" fullWidth onClick={() => navigate('/checkout')}>
                Proceed to quote request
              </Button>
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-[12px] bg-surface border border-border text-primary text-sm font-semibold hover:bg-bg"
              >
                <Phone className="w-4 h-4 text-accent" />
                Call {BRAND_INFO.phone}
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
