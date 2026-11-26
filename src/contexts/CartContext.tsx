import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ARTISAN_PRODUCTS, ArtisanProduct } from '../data/products';

export interface CartItem {
  productId: string;
  variant: string;
  quantity: number;
}

export interface HydratedCartItem extends CartItem {
  product: ArtisanProduct;
  lineTotalPkr: number;
}

interface CartContextValue {
  items: HydratedCartItem[];
  totalItemsCount: number;
  subtotalPkr: number;
  deliveryFeePkr: number;
  totalPkr: number;
  artisanSharePkr: number;
  educationSharePkr: number;
  freeDeliveryThresholdPkr: number;
  addToCart: (productId: string, variant?: string, quantity?: number) => void;
  updateQuantity: (productId: string, variant: string, quantity: number) => void;
  updateVariant: (productId: string, oldVariant: string, newVariant: string) => void;
  removeFromCart: (productId: string, variant: string) => void;
  clearCart: () => void;
}

const CART_STORAGE_KEY = 'espa_artisan_cart_v1';
const FREE_DELIVERY_THRESHOLD_PKR = 5000;
const STANDARD_DELIVERY_FEE_PKR = 250;

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [rawItems, setRawItems] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(rawItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [rawItems]);

  const items = useMemo<HydratedCartItem[]>(() => {
    return rawItems
      .map((item) => {
        const product = ARTISAN_PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        const safeVariant =
          item.variant && product.variants.includes(item.variant)
            ? item.variant
            : product.variants[0] || 'Standard';
        const safeQty = Math.max(1, Math.min(20, Number(item.quantity) || 1));
        return {
          productId: product.id,
          variant: safeVariant,
          quantity: safeQty,
          product,
          lineTotalPkr: product.pricePkr * safeQty,
        };
      })
      .filter((entry): entry is HydratedCartItem => entry !== null);
  }, [rawItems]);

  const addToCart = (productId: string, variant?: string, quantity = 1) => {
    const product = ARTISAN_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const chosenVariant =
      variant && product.variants.includes(variant) ? variant : product.variants[0] || 'Standard';
    const addQty = Math.max(1, Math.min(20, quantity));

    setRawItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.productId === productId && i.variant === chosenVariant
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: Math.min(20, next[existingIdx].quantity + addQty),
        };
        return next;
      }
      return [...prev, { productId, variant: chosenVariant, quantity: addQty }];
    });
  };

  const updateQuantity = (productId: string, variant: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variant);
      return;
    }
    const clamped = Math.max(1, Math.min(20, quantity));
    setRawItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variant === variant
          ? { ...item, quantity: clamped }
          : item
      )
    );
  };

  const updateVariant = (productId: string, oldVariant: string, newVariant: string) => {
    if (oldVariant === newVariant) return;
    setRawItems((prev) => {
      const target = prev.find((i) => i.productId === productId && i.variant === oldVariant);
      if (!target) return prev;
      const duplicate = prev.find((i) => i.productId === productId && i.variant === newVariant);
      if (duplicate) {
        return prev
          .filter((i) => !(i.productId === productId && i.variant === oldVariant))
          .map((i) =>
            i.productId === productId && i.variant === newVariant
              ? { ...i, quantity: Math.min(20, i.quantity + target.quantity) }
              : i
          );
      }
      return prev.map((i) =>
        i.productId === productId && i.variant === oldVariant ? { ...i, variant: newVariant } : i
      );
    });
  };

  const removeFromCart = (productId: string, variant: string) => {
    setRawItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variant === variant))
    );
  };

  const clearCart = () => {
    setRawItems([]);
  };

  const totalItemsCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalPkr = useMemo(
    () => items.reduce((sum, item) => sum + item.lineTotalPkr, 0),
    [items]
  );

  const deliveryFeePkr = useMemo(() => {
    if (items.length === 0) return 0;
    return subtotalPkr >= FREE_DELIVERY_THRESHOLD_PKR ? 0 : STANDARD_DELIVERY_FEE_PKR;
  }, [items.length, subtotalPkr]);

  const totalPkr = subtotalPkr + deliveryFeePkr;

  const artisanSharePkr = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum + Math.round((item.lineTotalPkr * item.product.artisanSharePercent) / 100),
        0
      ),
    [items]
  );

  const educationSharePkr = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum + Math.round((item.lineTotalPkr * item.product.educationSharePercent) / 100),
        0
      ),
    [items]
  );

  const value: CartContextValue = {
    items,
    totalItemsCount,
    subtotalPkr,
    deliveryFeePkr,
    totalPkr,
    artisanSharePkr,
    educationSharePkr,
    freeDeliveryThresholdPkr: FREE_DELIVERY_THRESHOLD_PKR,
    addToCart,
    updateQuantity,
    updateVariant,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
