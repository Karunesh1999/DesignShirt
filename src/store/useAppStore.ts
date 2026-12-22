import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, QuoteOrder, SavedDesign, UserAccount } from '../types';

interface AppState {
  onboardingComplete: boolean;
  setOnboardingComplete: (done: boolean) => void;

  user: UserAccount;
  login: (user: Partial<UserAccount>) => void;
  logout: () => void;
  updateUser: (updates: Partial<UserAccount>) => void;

  recentSearches: string[];
  addRecentSearch: (q: string) => void;
  clearRecentSearches: () => void;

  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  updateCartItem: (id: string, updates: Partial<CartItem>) => void;
  duplicateCartItem: (id: string) => void;
  removeCartItem: (id: string) => void;
  clearCart: () => void;

  savedDesigns: SavedDesign[];
  saveDesign: (design: SavedDesign) => void;
  deleteDesign: (id: string) => void;

  orders: QuoteOrder[];
  addOrder: (order: QuoteOrder) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      onboardingComplete: false,
      setOnboardingComplete: (done) => set({ onboardingComplete: done }),

      user: {
        isAuthenticated: false,
        name: 'Guest Shopper',
        email: '',
        phone: '',
        organization: '',
      },
      login: (u) =>
        set((s) => ({
          user: { ...s.user, ...u, isAuthenticated: true },
        })),
      logout: () =>
        set({
          user: {
            isAuthenticated: false,
            name: 'Guest Shopper',
            email: '',
            phone: '',
            organization: '',
          },
        }),
      updateUser: (updates) =>
        set((s) => ({ user: { ...s.user, ...updates } })),

      recentSearches: ['Gildan', 'Hoodie', 'Polo', 'Apron'],
      addRecentSearch: (q) => {
        const trimmed = q.trim();
        if (!trimmed) return;
        const filtered = get().recentSearches.filter(
          (x) => x.toLowerCase() !== trimmed.toLowerCase()
        );
        set({ recentSearches: [trimmed, ...filtered].slice(0, 6) });
      },
      clearRecentSearches: () => set({ recentSearches: [] }),

      cart: [],
      addToCart: (item) => set((s) => ({ cart: [...s.cart, item] })),
      updateCartItem: (id, updates) =>
        set((s) => ({
          cart: s.cart.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        })),
      duplicateCartItem: (id) => {
        const found = get().cart.find((c) => c.id === id);
        if (!found) return;
        set((s) => ({
          cart: [
            ...s.cart,
            {
              ...found,
              id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            },
          ],
        }));
      },
      removeCartItem: (id) =>
        set((s) => ({ cart: s.cart.filter((c) => c.id !== id) })),
      clearCart: () => set({ cart: [] }),

      savedDesigns: [],
      saveDesign: (design) =>
        set((s) => {
          const exists = s.savedDesigns.some((d) => d.id === design.id);
          return {
            savedDesigns: exists
              ? s.savedDesigns.map((d) => (d.id === design.id ? design : d))
              : [design, ...s.savedDesigns],
          };
        }),
      deleteDesign: (id) =>
        set((s) => ({
          savedDesigns: s.savedDesigns.filter((d) => d.id !== id),
        })),

      orders: [],
      addOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
    }),
    { name: 'dap-now-mobile-app-v1' }
  )
);
