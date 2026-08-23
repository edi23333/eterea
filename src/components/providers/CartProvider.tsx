"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import {
  cartSubtotal,
  parseCart,
  readCartRaw,
  subscribeToCart,
  writeCart,
} from "@/lib/cart/storage";
import type { CartItem, Product } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isReady: boolean;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function getServerCartRaw() {
  return "[]";
}

function nextItems(
  items: CartItem[],
  product: Product,
  quantity: number,
): CartItem[] {
  const existing = items.find((item) => item.productId === product.id);
  const nextQuantity = (existing?.quantity ?? 0) + quantity;

  if (product.stock > 0 && nextQuantity > product.stock) {
    return items;
  }

  if (existing) {
    return items.map((item) =>
      item.productId === product.id ? { ...item, quantity: nextQuantity } : item,
    );
  }

  return [
    ...items,
    {
      productId: product.id,
      quantity,
      name: product.name,
      imageUrl: product.image_url,
      displayPrice: product.price,
    },
  ];
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribeToCart, readCartRaw, getServerCartRaw);
  const items = useMemo(() => parseCart(raw), [raw]);

  const value = useMemo<CartContextValue>(() => {
    return {
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: cartSubtotal(items),
      isReady: true,
      addItem(product, quantity = 1) {
        writeCart(nextItems(items, product, quantity));
      },
      updateQuantity(productId, quantity) {
        if (quantity <= 0) {
          writeCart(items.filter((item) => item.productId !== productId));
          return;
        }

        writeCart(
          items.map((item) =>
            item.productId === productId ? { ...item, quantity } : item,
          ),
        );
      },
      removeItem(productId) {
        writeCart(items.filter((item) => item.productId !== productId));
      },
      clearCart() {
        writeCart([]);
      },
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider.");
  }

  return context;
}
