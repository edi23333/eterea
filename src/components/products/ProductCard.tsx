import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/products/AddToCartButton";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col">
      <Link href={`/products/${product.id}`} className="overflow-hidden rounded-sm bg-paper">
        <div className="relative aspect-[4/5]">
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">{product.category}</p>
        <Link href={`/products/${product.id}`} className="mt-2 font-serif text-2xl">
          {product.name}
        </Link>
        <p className="mt-2 text-sm text-muted">{formatPrice(product.price)}</p>
        <div className="mt-5">
          <AddToCartButton product={product} className="w-full" />
        </div>
      </div>
    </article>
  );
}
