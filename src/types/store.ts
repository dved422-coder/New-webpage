export type CategoryId = 'diecast' | 'charms' | 'sippers' | 'purses';

export type OccasionId = 'birthdays' | 'festivals' | 'desk-return' | 'anniversaries';

export type ViewRoute =
  | 'home'
  | 'catalog'
  | 'product'
  | 'checkout'
  | 'track-order';

export interface ProductVariant {
  id: string;
  label: string;
  swatchHex: string;
  priceDelta?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  tintBgClass: string;
  tintTextClass: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: Array<{ label: string; value: string }>;
  occasions: OccasionId[];
  variants: ProductVariant[];
  stockCount: number;
  isBestseller?: boolean;
  isFeaturedBox?: boolean;
  badgeText?: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  quantity: number;
  giftNote?: string;
}

export type RibbonColor = 'gold' | 'amethyst' | 'coral' | 'emerald';

export type PaymentMethod = 'upi' | 'card' | 'cod';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
}

export type OrderStage = 'confirmed' | 'wrapping' | 'dispatched' | 'delivered';

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  items: Array<{
    productId: string;
    name: string;
    image: string;
    variantLabel: string;
    quantity: number;
    unitPrice: number;
    tintBgClass: string;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  couponCode?: string;
  giftWrap: boolean;
  ribbonColor: RibbonColor;
  personalNote: string;
  paymentMethod: PaymentMethod;
  address: ShippingAddress;
  stage: OrderStage;
  estimatedDelivery: string;
}

export interface BulkInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  occasion: string;
  quantity: number;
  notes: string;
  submittedAt: string;
}
