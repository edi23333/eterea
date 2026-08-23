import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/products/ProductDetails";
import { SetupNotice } from "@/components/ui/SetupNotice";
import { isSupabaseConfigured } from "@/lib/env";
import { getProductById } from "@/lib/products";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!isSupabaseConfigured()) {
    return { title: "Product" };
  }

  const { id } = await params;
  const product = await getProductById(id);

  return {
    title: product?.name ?? "Product",
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!isSupabaseConfigured()) {
    return <SetupNotice />;
  }

  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <section className="mx-auto grid max-w-6xl items-start gap-12 px-5 py-16 md:grid-cols-2 md:px-8">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-paper">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          priority
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
      <ProductDetails product={product} />
    </section>
  );
}
