"use client";

import { useState } from "react";
import { AddToCartButton } from "@/components/products/AddToCartButton";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductDetails({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.22em] text-gold">{product.category}</p>
      <h1 className="mt-4 font-serif text-4xl md:text-5xl">{product.name}</h1>
      <p className="mt-5 text-xl text-ink/80">{formatPrice(product.price)}</p>
      <p className="mt-6 max-w-xl text-base leading-8 text-muted">{product.description}</p>
      <p className="mt-4 text-sm text-muted">
        {product.stock > 0 ? `${product.stock} in stock` : "Currently sold out"}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <QuantitySelector
          value={quantity}
          max={Math.max(1, product.stock)}
          onChange={setQuantity}
        />
        <AddToCartButton product={product} quantity={quantity} />
      </div>
    </div>
  );
}
