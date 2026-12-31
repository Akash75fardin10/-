export type Language = 'bn' | 'en';

export type CategoryId =
  | 'all'
  | 'laptops'
  | 'smartphones'
  | 'audio'
  | 'wearables'
  | 'accessories';

export type PriceRangeId = 'all' | 'under-20k' | '20k-70k' | 'above-70k';
export type SortOptionId = 'featured' | 'price-asc' | 'price-desc';
export type PaymentMethod = 'cod' | 'bkash';
export type DeliveryZoneCost = 60 | 120;

export interface ProductLocaleInfo {
  name: string;
  shortSpec: string;
  desc: string;
  specs: string[];
  warranty: string;
}

export interface ProductColorVariant {
  id: string;
  bn: string;
  en: string;
  code: string;
  swatch: string;
}

export interface ProductConfigVariant {
  id: string;
  label: string;
  price: number;
  oldPrice: number;
  sku: string;
}

export interface Product {
  id: number;
  skuBase: string;
  category: Exclude<CategoryId, 'all'>;
  brand: string;
  price: number;
  oldPrice: number;
  inStock: boolean;
  rating: string;
  img: string;
  fallbackImg?: string;
  bn: ProductLocaleInfo;
  en: ProductLocaleInfo;
  colors: ProductColorVariant[];
  configs: ProductConfigVariant[];
}

export interface CartItem {
  key: string;
  productId: number;
  colorId: string;
  configId: string;
  sku: string;
  unitPrice: number;
  qty: number;
}

export type OrderStatus = 'pending' | 'processing' | 'delivered' | 'cancelled';

export interface OrderRecord {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  deliveryZone: DeliveryZoneCost;
  paymentMethod: PaymentMethod;
  subtotal: number;
  total: number;
  itemCount: number;
  status: OrderStatus;
  createdAt: string;
}
