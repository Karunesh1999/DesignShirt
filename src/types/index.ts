export type CategorySlug =
  | 't-shirts'
  | 'sweatshirts'
  | 'sweatpants-shorts'
  | 'polo-shirts'
  | 'tote-bags'
  | 'aprons';

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  count: number;
  url: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export type PrintLocation = 'front' | 'back' | 'left-chest' | 'sleeve';

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: CategorySlug;
  image: string;
  gallery: string[];
  url: string;
  description: string;
  specs: string[];
  colors: ProductColor[];
  sizes: string[];
  popular?: boolean;
  featured?: boolean;
  quoteOnly: true;
}

export interface BlogPost {
  id: string;
  title: string;
  url: string;
  image: string;
  excerpt: string;
  category: string;
}

export type DesignSide = 'front' | 'back';
export type DesignElementType = 'text' | 'graphic' | 'image';

export interface DesignElement {
  id: string;
  type: DesignElementType;
  side: DesignSide;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  text?: string;
  fontFamily?: string;
  fontSize?: number;
  fill?: string;
  src?: string;
  label?: string;
  lowResWarning?: boolean;
}

export interface SavedDesign {
  id: string;
  name: string;
  productId: string;
  productName: string;
  colorName: string;
  colorHex: string;
  elements: DesignElement[];
  thumbnailDataUrl?: string;
  updatedAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  image: string;
  colorName: string;
  colorHex: string;
  sizeQuantities: Record<string, number>;
  totalQuantity: number;
  printLocations: PrintLocation[];
  designId?: string;
  designThumbnail?: string;
}

export type OrderStatus =
  | 'Requested'
  | 'Quoted'
  | 'Design Approved'
  | 'Printing'
  | 'Shipped'
  | 'Delivered';

export interface QuoteOrder {
  id: string;
  referenceNumber: string;
  createdAt: string;
  status: OrderStatus;
  items: CartItem[];
  contact: {
    name: string;
    email: string;
    phone: string;
    organization?: string;
    eventType: string;
    dateNeeded?: string;
    shippingState: string;
    shippingZip: string;
    notes?: string;
  };
  isSample?: boolean;
}

export interface UserAccount {
  isAuthenticated: boolean;
  name: string;
  email: string;
  phone: string;
  organization: string;
}
