import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, Palette, ShoppingBag, User } from 'lucide-react';
import { motion } from 'framer-motion';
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
  const { pathname } = useLocation();

  const activeIndex = Math.max(
    0,
    BOTTOM_NAV_ITEMS.findIndex(
      (item) => pathname === item.to || (item.to !== '/home' && pathname.startsWith(item.to))
    )
  );

  // Center X of the active tab in a 0..100 SVG viewBox width (5 equal columns)
  const slotWidth = 100 / BOTTOM_NAV_ITEMS.length;
  const centerX = activeIndex * slotWidth + slotWidth / 2;

  // Concave curved notch path matching the attached reference style
  const r = 9; // notch half-width in viewBox units
  const notchPath = `
    M 0,0
    L ${centerX - r - 4},0
    C ${centerX - r},0 ${centerX - r * 0.72},24 ${centerX},24
    C ${centerX + r * 0.72},24 ${centerX + r},0 ${centerX + r + 4},0
    L 100,0
    L 100,64
    L 0,64
    Z
  `;

  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[406px] z-40 safe-bottom pointer-events-none"
    >
      <div className="relative h-16 w-full pointer-events-auto">
        {/* Floating Background Bar with Smooth Curved Notch */}
        <svg
          viewBox="0 0 100 64"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full rounded-[20px] overflow-hidden backdrop-blur-md drop-shadow-[0_10px_24px_rgba(20,43,69,0.28)]"
          aria-hidden="true"
        >
          <motion.path
            initial={false}
            d={notchPath}
            fill="rgba(20, 43, 69, 0.86)"
            animate={{ d: notchPath }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
          />
        </svg>

        {/* Active Floating Circle Button */}
        <motion.div
          initial={false}
          className="absolute -top-3.5 pointer-events-none z-10 flex items-center justify-center"
          style={{ width: `${slotWidth}%` }}
          animate={{ left: `${activeIndex * slotWidth}%` }}
          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        >
          <div className="w-11 h-11 rounded-full bg-surface shadow-[0_4px_12px_rgba(20,43,69,0.2)] flex items-center justify-center border border-border/40" />
        </motion.div>

        {/* Navigation Links */}
        <div className="relative z-20 grid grid-cols-4 h-16 items-center">
          {BOTTOM_NAV_ITEMS.map((item, idx) => {
            const Icon = ICONS[item.key];
            const isActive = idx === activeIndex;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                aria-label={item.label}
                className="relative flex flex-col items-center justify-center h-full min-h-[44px] cursor-pointer"
              >
                <motion.div
                  initial={false}
                  animate={{ y: isActive ? -22 : 0 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="relative flex items-center justify-center"
                >
                  <Icon
                    className={`w-5 h-5 transition-colors ${
                      isActive ? 'text-accent' : 'text-white/90'
                    }`}
                    strokeWidth={isActive ? 2.4 : 2}
                  />
                  {item.key === 'cart' && cartCount > 0 && (
                    <span
                      className={`absolute -top-2 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center leading-none ${
                        isActive
                          ? 'bg-primary text-white'
                          : 'bg-accent text-white'
                      }`}
                    >
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </motion.div>
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
