import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  BulkInquiry,
  CartItem,
  CategoryId,
  OccasionId,
  OrderRecord,
  PaymentMethod,
  RibbonColor,
  ShippingAddress,
  ViewRoute,
} from '../types/store';
import { FREE_WRAP_THRESHOLD, getProductById, PRODUCTS } from '../data/products';

const CART_STORAGE_KEY = 'dinesh_emporium_cart_v1';
const ORDERS_STORAGE_KEY = 'dinesh_emporium_orders_v1';
const PREFS_STORAGE_KEY = 'dinesh_emporium_prefs_v1';
const INQUIRIES_STORAGE_KEY = 'dinesh_emporium_inquiries_v1';

const DEFAULT_CART: CartItem[] = [
  {
    productId: 'rosso-corsa-gt',
    variantId: 'rosso-red',
    variantLabel: 'Rosso Red',
    quantity: 1,
  },
  {
    productId: 'evil-eye-keyring',
    variantId: 'turquoise',
    variantLabel: 'Turquoise Blue',
    quantity: 1,
  },
  {
    productId: 'cobalt-coral-flask',
    variantId: 'cobalt-coral',
    variantLabel: 'Cobalt / Coral',
    quantity: 1,
  },
];

const DEFAULT_ORDERS: OrderRecord[] = [
  {
    orderId: 'DE-2408',
    createdAt: '2026-12-27T11:30:00.000Z',
    items: [
      {
        productId: 'quilted-amethyst-crossbody',
        name: 'Quilted Amethyst Crossbody',
        image: PRODUCTS[3].image,
        variantLabel: 'Amethyst Plum',
        quantity: 1,
        unitPrice: 1599,
        tintBgClass: 'bg-amethyst-tint',
      },
      {
        productId: 'brass-fortune-turtle',
        name: 'Gilded Brass Fortune Turtle',
        image: PRODUCTS[5].image,
        variantLabel: 'Satin Brass',
        quantity: 1,
        unitPrice: 699,
        tintBgClass: 'bg-gold-tint',
      },
    ],
    subtotal: 2298,
    discount: 0,
    shipping: 0,
    total: 2298,
    giftWrap: true,
    ribbonColor: 'gold',
    personalNote: 'Wishing you joy, brightness, and a wonderful new year ahead.',
    paymentMethod: 'upi',
    address: {
      fullName: 'Ananya Deshmukh',
      phone: '9820412345',
      email: 'ananya.d@example.in',
      street: '14 Lotus Courtyard, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pinCode: '560038',
    },
    stage: 'wrapping',
    estimatedDelivery: '31 Dec 2026',
  },
];

interface GiftPrefs {
  giftWrap: boolean;
  ribbonColor: RibbonColor;
  personalNote: string;
}

interface StoreContextValue {
  view: ViewRoute;
  selectedCategory: CategoryId | 'all';
  selectedOccasion: OccasionId | 'all';
  selectedProductId: string;
  searchQuery: string;
  cart: CartItem[];
  bagCount: number;
  subtotal: number;
  freeWrapRemaining: number;
  isBagDrawerOpen: boolean;
  isSearchOpen: boolean;
  isBulkModalOpen: boolean;
  giftPrefs: GiftPrefs;
  orders: OrderRecord[];
  activeOrderId: string | null;
  toastMessage: string | null;
  bulkInquiries: BulkInquiry[];
  navigateHome: () => void;
  navigateCatalog: (opts?: { category?: CategoryId | 'all'; occasion?: OccasionId | 'all'; query?: string }) => void;
  navigateProduct: (productId: string) => void;
  navigateCheckout: () => void;
  navigateTrackOrder: (orderId?: string) => void;
  setSearchQuery: (q: string) => void;
  setSelectedCategory: (cat: CategoryId | 'all') => void;
  setSelectedOccasion: (occ: OccasionId | 'all') => void;
  openBagDrawer: () => void;
  closeBagDrawer: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openBulkModal: () => void;
  closeBulkModal: () => void;
  addToCart: (productId: string, variantId?: string, quantity?: number, giftNote?: string, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  updateGiftPrefs: (patch: Partial<GiftPrefs>) => void;
  placeOrder: (payload: {
    address: ShippingAddress;
    paymentMethod: PaymentMethod;
    couponCode?: string;
    discount: number;
    shipping: number;
  }) => OrderRecord;
  submitBulkInquiry: (inquiry: Omit<BulkInquiry, 'id' | 'submittedAt'>) => void;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState<ViewRoute>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionId | 'all'>('all');
  const [selectedProductId, setSelectedProductId] = useState<string>('collector-heritage-box');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>(() => loadJson<CartItem[]>(CART_STORAGE_KEY, DEFAULT_CART));
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadJson<OrderRecord[]>(ORDERS_STORAGE_KEY, DEFAULT_ORDERS));
  const [bulkInquiries, setBulkInquiries] = useState<BulkInquiry[]>(() => loadJson<BulkInquiry[]>(INQUIRIES_STORAGE_KEY, []));
  const [giftPrefs, setGiftPrefs] = useState<GiftPrefs>(() =>
    loadJson<GiftPrefs>(PREFS_STORAGE_KEY, {
      giftWrap: true,
      ribbonColor: 'gold',
      personalNote: '',
    }),
  );

  const [isBagDrawerOpen, setIsBagDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(DEFAULT_ORDERS[0].orderId);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(giftPrefs));
    } catch {
      // ignore storage errors
    }
  }, [giftPrefs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(bulkInquiries));
    } catch {
      // ignore storage errors
    }
  }, [bulkInquiries]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = useCallback(() => {
    setView('home');
    setIsBagDrawerOpen(false);
    setIsSearchOpen(false);
    scrollToTop();
  }, []);

  const navigateCatalog = useCallback(
    (opts?: { category?: CategoryId | 'all'; occasion?: OccasionId | 'all'; query?: string }) => {
      setSelectedCategory(opts?.category ?? 'all');
      setSelectedOccasion(opts?.occasion ?? 'all');
      if (opts?.query !== undefined) {
        setSearchQuery(opts.query);
      } else {
        setSearchQuery('');
      }
      setView('catalog');
      setIsBagDrawerOpen(false);
      setIsSearchOpen(false);
      scrollToTop();
    },
    [],
  );

  const navigateProduct = useCallback((productId: string) => {
    setSelectedProductId(productId);
    setView('product');
    setIsBagDrawerOpen(false);
    setIsSearchOpen(false);
    scrollToTop();
  }, []);

  const navigateCheckout = useCallback(() => {
    setView('checkout');
    setIsBagDrawerOpen(false);
    setIsSearchOpen(false);
    scrollToTop();
  }, []);

  const navigateTrackOrder = useCallback((orderId?: string) => {
    if (orderId) {
      setActiveOrderId(orderId);
    } else if (orders.length > 0) {
      setActiveOrderId(orders[0].orderId);
    }
    setView('track-order');
    setIsBagDrawerOpen(false);
    setIsSearchOpen(false);
    scrollToTop();
  }, [orders]);

  const bagCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = getProductById(item.productId);
      if (!product) return sum;
      const variant = product.variants.find((v) => v.id === item.variantId);
      const unitPrice = product.price + (variant?.priceDelta ?? 0);
      return sum + unitPrice * item.quantity;
    }, 0);
  }, [cart]);

  const freeWrapRemaining = Math.max(0, FREE_WRAP_THRESHOLD - subtotal);

  const addToCart = useCallback(
    (productId: string, variantId?: string, quantity = 1, giftNote?: string, openDrawer = false) => {
      const product = getProductById(productId);
      if (!product) return;
      const chosenVariant =
        product.variants.find((v) => v.id === variantId) ?? product.variants[0];

      setCart((prev) => {
        const idx = prev.findIndex(
          (i) => i.productId === productId && i.variantId === chosenVariant.id,
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = {
            ...next[idx],
            quantity: next[idx].quantity + quantity,
            giftNote: giftNote?.trim() || next[idx].giftNote,
          };
          return next;
        }
        return [
          ...prev,
          {
            productId,
            variantId: chosenVariant.id,
            variantLabel: chosenVariant.label,
            quantity,
            giftNote: giftNote?.trim() || undefined,
          },
        ];
      });

      if (openDrawer) {
        setIsBagDrawerOpen(true);
      }
      showToast(`Added ${product.name} to your Gift Bag`);
    },
    [showToast],
  );

  const updateQuantity = useCallback((productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => !(i.productId === productId && i.variantId === variantId)));
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId && i.variantId === variantId ? { ...i, quantity } : i,
      ),
    );
  }, []);

  const removeFromCart = useCallback((productId: string, variantId: string) => {
    setCart((prev) => prev.filter((i) => !(i.productId === productId && i.variantId === variantId)));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const updateGiftPrefs = useCallback((patch: Partial<GiftPrefs>) => {
    setGiftPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const placeOrder = useCallback(
    (payload: {
      address: ShippingAddress;
      paymentMethod: PaymentMethod;
      couponCode?: string;
      discount: number;
      shipping: number;
    }): OrderRecord => {
      const orderItems = cart
        .map((item) => {
          const product = getProductById(item.productId);
          if (!product) return null;
          const variant = product.variants.find((v) => v.id === item.variantId);
          const unitPrice = product.price + (variant?.priceDelta ?? 0);
          return {
            productId: product.id,
            name: product.name,
            image: product.image,
            variantLabel: item.variantLabel,
            quantity: item.quantity,
            unitPrice,
            tintBgClass: product.tintBgClass,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const itemsSubtotal = orderItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
      const total = Math.max(0, itemsSubtotal - payload.discount + payload.shipping);
      const randomSuffix = Math.floor(1000 + Math.random() * 8999);
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 4);
      const estimatedDelivery = deliveryDate.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

      const order: OrderRecord = {
        orderId: `DE-${randomSuffix}`,
        createdAt: new Date().toISOString(),
        items: orderItems,
        subtotal: itemsSubtotal,
        discount: payload.discount,
        shipping: payload.shipping,
        total,
        couponCode: payload.couponCode,
        giftWrap: giftPrefs.giftWrap,
        ribbonColor: giftPrefs.ribbonColor,
        personalNote: giftPrefs.personalNote,
        paymentMethod: payload.paymentMethod,
        address: payload.address,
        stage: 'confirmed',
        estimatedDelivery,
      };

      setOrders((prev) => [order, ...prev]);
      setActiveOrderId(order.orderId);
      setCart([]);
      setView('track-order');
      scrollToTop();
      showToast(`Order ${order.orderId} confirmed!`);
      return order;
    },
    [cart, giftPrefs, showToast],
  );

  const submitBulkInquiry = useCallback(
    (inquiry: Omit<BulkInquiry, 'id' | 'submittedAt'>) => {
      const record: BulkInquiry = {
        ...inquiry,
        id: `BLK-${Math.floor(100 + Math.random() * 899)}`,
        submittedAt: new Date().toISOString(),
      };
      setBulkInquiries((prev) => [record, ...prev]);
      showToast(`Bulk gift inquiry ${record.id} saved — our team will reply within 24h.`);
    },
    [showToast],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      view,
      selectedCategory,
      selectedOccasion,
      selectedProductId,
      searchQuery,
      cart,
      bagCount,
      subtotal,
      freeWrapRemaining,
      isBagDrawerOpen,
      isSearchOpen,
      isBulkModalOpen,
      giftPrefs,
      orders,
      activeOrderId,
      toastMessage,
      bulkInquiries,
      navigateHome,
      navigateCatalog,
      navigateProduct,
      navigateCheckout,
      navigateTrackOrder,
      setSearchQuery,
      setSelectedCategory,
      setSelectedOccasion,
      openBagDrawer: () => setIsBagDrawerOpen(true),
      closeBagDrawer: () => setIsBagDrawerOpen(false),
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      openBulkModal: () => setIsBulkModalOpen(true),
      closeBulkModal: () => setIsBulkModalOpen(false),
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      updateGiftPrefs,
      placeOrder,
      submitBulkInquiry,
      showToast,
    }),
    [
      view,
      selectedCategory,
      selectedOccasion,
      selectedProductId,
      searchQuery,
      cart,
      bagCount,
      subtotal,
      freeWrapRemaining,
      isBagDrawerOpen,
      isSearchOpen,
      isBulkModalOpen,
      giftPrefs,
      orders,
      activeOrderId,
      toastMessage,
      bulkInquiries,
      navigateHome,
      navigateCatalog,
      navigateProduct,
      navigateCheckout,
      navigateTrackOrder,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      updateGiftPrefs,
      placeOrder,
      submitBulkInquiry,
      showToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
