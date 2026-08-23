"use client";

import Image from "next/image";
import { useCart } from "@/components/providers/CartProvider";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { formatPrice } from "@/lib/format";

export function CartView() {
  const { items, subtotal, isReady, updateQuantity, removeItem } = useCart();

  if (!isReady) {
    return <p className="text-muted">Loading your cart…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-sm bg-paper px-6 py-16 text-center">
        <p className="font-serif text-3xl">Your cart is empty</p>
        <p className="mt-3 text-muted">Add a piece you love, then come back to check out.</p>
        <div className="mt-8">
          <Button href="/products">Browse products</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
      <div className="space-y-8">
        {items.map((item) => (
          <article key={item.productId} className="flex gap-5 border-b border-ink/8 pb-8">
            <div className="relative h-28 w-24 overflow-hidden rounded-sm bg-paper">
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl">{item.name}</h2>
                <p className="mt-1 text-sm text-muted">{formatPrice(item.displayPrice)}</p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <QuantitySelector
                  value={item.quantity}
                  onChange={(value) => updateQuantity(item.productId, value)}
                />
                <button
                  type="button"
                  className="text-xs uppercase tracking-[0.16em] text-muted hover:text-gold"
                  onClick={() => removeItem(item.productId)}
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <aside className="h-fit rounded-sm bg-paper p-6">
        <h2 className="font-serif text-3xl">Summary</h2>
        <div className="mt-6 flex justify-between text-sm">
          <span className="text-muted">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="mt-3 flex justify-between text-sm">
          <span className="text-muted">Delivery</span>
          <span>Cash on delivery</span>
        </div>
        <div className="mt-6 flex justify-between border-t border-ink/10 pt-5 font-medium">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-4 text-xs leading-6 text-muted">
          The total you see here is only an estimate. The server calculates the real total
          from database prices when you place the order.
        </p>
        <div className="mt-6">
          <Button href="/checkout" className="w-full">
            Continue to checkout
          </Button>
        </div>
      </aside>
    </div>
  );
}
