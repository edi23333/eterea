import { createPublicSupabaseClient } from "@/lib/supabase/public";
import type { Product } from "@/lib/types";

function toProduct(row: Product): Product {
  return {
    ...row,
    price: Number(row.price),
  };
}

export async function getProducts(category?: string) {
  const supabase = createPublicSupabaseClient();
  let query = supabase
    .from("products")
    .select("id, name, description, price, image_url, category, stock, created_at")
    .order("created_at", { ascending: true });

  if (category && category !== "All") {
    query = query.eq("category", category);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map(toProduct);
}

export async function getProductById(id: string) {
  const supabase = createPublicSupabaseClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, name, description, price, image_url, category, stock, created_at")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data ? toProduct(data as Product) : null;
}

export async function getFeaturedProducts() {
  const products = await getProducts();
  return products.slice(0, 3);
}

export async function getCategories() {
  const products = await getProducts();
  return ["All", ...Array.from(new Set(products.map((product) => product.category)))];
}
