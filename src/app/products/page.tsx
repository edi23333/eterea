import { CategoryFilter } from "@/components/products/CategoryFilter";
import { ProductCard } from "@/components/products/ProductCard";
import { SetupNotice } from "@/components/ui/SetupNotice";
import { isSupabaseConfigured } from "@/lib/env";
import { getCategories, getProducts } from "@/lib/products";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Shop",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = category || "All";

  if (!isSupabaseConfigured()) {
    return <SetupNotice />;
  }

  let products: Product[] = [];
  let categories: string[] = ["All"];
  let errorMessage = "";

  try {
    [products, categories] = await Promise.all([getProducts(active), getCategories()]);
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : "Could not load products.";
  }

  if (errorMessage) {
    return <SetupNotice message={errorMessage} />;
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <p className="text-xs uppercase tracking-[0.22em] text-gold">Collection</p>
      <h1 className="mt-3 font-serif text-5xl">All products</h1>
      <div className="mt-8">
        <CategoryFilter categories={categories} active={active} />
      </div>
      {products.length === 0 ? (
        <p className="mt-16 text-muted">No products in this category yet.</p>
      ) : (
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
