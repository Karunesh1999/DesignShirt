import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, LayoutGrid, Palette, ShoppingBag, User } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { BOTTOM_NAV_ITEMS } from '../../data/navigation';

const ICONS = {
  home: Home,
  categories: LayoutGrid,
  studio: Palette,
  cart: ShoppingBag,
  account: User,
};

export const BottomNav: React.FC = () => {
  const cartCount = useAppStore((s) => s.cart.length);

  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface border-t border-border z-40 safe-bottom"
    >
      <div className="grid grid-cols-5 h-16">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.key];
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors min-h-[44px] ${
                  isActive ? 'text-accent font-semibold' : 'text-text-secondary hover:text-primary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="relative">
                    <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} />
                    {item.key === 'cart' && cartCount > 0 && (
                      <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center leading-none">
                        {cartCount > 99 ? '99+' : cartCount}
                      </span>
                    )}
                  </div>
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
