import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, ShoppingBag, User } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { BRAND_INFO } from '../../utils/brand';

export interface TopBarProps {
  title?: string;
  showLogo?: boolean;
  showBack?: boolean;
  showSearch?: boolean;
  showAccount?: boolean;
  showCart?: boolean;
  rightSlot?: React.ReactNode;
}

export const TopBar: React.FC<TopBarProps> = ({
  title,
  showLogo = false,
  showBack = false,
  showSearch = false,
  showAccount = false,
  showCart = false,
  rightSlot,
}) => {
  const navigate = useNavigate();
  const cartCount = useAppStore((s) => s.cart.length);

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-border safe-top">
      <div className="flex items-center justify-between h-14 px-3 gap-2">
        <div className="flex items-center gap-1 min-w-0">
          {showBack && (
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="tap-target inline-flex items-center justify-center rounded-full text-primary hover:bg-bg cursor-pointer -ml-1"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          {showLogo ? (
            <button
              type="button"
              onClick={() => navigate('/home')}
              className="flex items-center cursor-pointer py-1"
              aria-label={BRAND_INFO.name}
            >
              <img
                src={BRAND_INFO.logo}
                alt={BRAND_INFO.name}
                className="h-8 w-auto object-contain"
              />
            </button>
          ) : (
            title && (
              <h1 className="text-base font-bold text-primary truncate">
                {title}
              </h1>
            )
          )}
        </div>

        <div className="flex items-center gap-0.5">
          {rightSlot}
          {showSearch && (
            <button
              type="button"
              onClick={() => navigate('/search')}
              aria-label="Search products"
              className="tap-target inline-flex items-center justify-center rounded-full text-primary hover:bg-bg cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
          )}
          {showAccount && (
            <button
              type="button"
              onClick={() => navigate('/account')}
              aria-label="Account"
              className="tap-target inline-flex items-center justify-center rounded-full text-primary hover:bg-bg cursor-pointer"
            >
              <User className="w-5 h-5" />
            </button>
          )}
          {showCart && (
            <button
              type="button"
              onClick={() => navigate('/cart')}
              aria-label={`Cart with ${cartCount} items`}
              className="tap-target relative inline-flex items-center justify-center rounded-full text-primary hover:bg-bg cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center leading-none">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
