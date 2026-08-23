import type { CartItem } from "@/lib/types";

export const CART_STORAGE_KEY = "luna-jewelry-cart";
export const CART_EVENT = "luna-cart-changed";

export function parseCart(raw: string | null): CartItem[] {
  try {
    const parsed = raw ? (JSON.parse(raw) as CartItem[]) : [];

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (item) =>
        item &&
        typeof item.productId === "string" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}

export function readCartRaw() {
  return window.localStorage.getItem(CART_STORAGE_KEY) ?? "[]";
}

export function writeCart(items: CartItem[]) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CART_EVENT));
}

export function subscribeToCart(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CART_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CART_EVENT, onStoreChange);
  };
}

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.displayPrice * item.quantity, 0);
}
