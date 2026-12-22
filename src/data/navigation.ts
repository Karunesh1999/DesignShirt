export interface NavItem {
  to: string;
  label: string;
  key: 'home' | 'categories' | 'studio' | 'cart' | 'account';
}

export const BOTTOM_NAV_ITEMS: NavItem[] = [
  { to: '/home', label: 'Home', key: 'home' },
  { to: '/categories', label: 'Shop', key: 'categories' },
  { to: '/studio', label: 'Studio', key: 'studio' },
  { to: '/cart', label: 'Cart', key: 'cart' },
  { to: '/account', label: 'Account', key: 'account' },
];
