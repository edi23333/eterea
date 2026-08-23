import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/lib/types";

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Featured</p>
          <h2 className="mt-3 font-serif text-4xl">Pieces we love right now</h2>
        </div>
        <Button href="/products" variant="ghost" className="hidden md:inline-flex">
          View all
        </Button>
      </div>
      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
