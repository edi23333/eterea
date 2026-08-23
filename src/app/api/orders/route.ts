import { NextResponse } from "next/server";
import { getOrderById, placeOrder } from "@/lib/orders";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import { validateCreateOrderPayload } from "@/lib/validation";
import type { Product } from "@/lib/types";

function friendlyError(message: string) {
  if (message.includes("Insufficient stock")) {
    return message;
  }

  if (message.includes("Product not found")) {
    return "One of the products in your cart is no longer available.";
  }

  if (message.includes("Quantity must be greater than 0")) {
    return "Each product quantity must be greater than 0.";
  }

  return message;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { data, errors } = validateCreateOrderPayload(body);

  if (!data) {
    return NextResponse.json({ error: "Please check the form.", errors }, { status: 400 });
  }

  // Extra check before the database function runs so the customer
  // gets a clear message if a product was removed from the catalog.
  const supabase = createPublicSupabaseClient();
  const productIds = data.items.map((item) => item.productId);
  const { data: products, error: productsError } = await supabase
    .from("products")
    .select("id, name, price, stock")
    .in("id", productIds);

  if (productsError) {
    return NextResponse.json({ error: productsError.message }, { status: 500 });
  }

  const productMap = new Map(
    ((products ?? []) as Pick<Product, "id" | "name" | "price" | "stock">[]).map(
      (product) => [product.id, product],
    ),
  );

  for (const item of data.items) {
    const product = productMap.get(item.productId);

    if (!product) {
      return NextResponse.json(
        { error: "One of the products in your cart could not be found." },
        { status: 400 },
      );
    }

    if (product.stock < item.quantity) {
      return NextResponse.json(
        { error: `Not enough stock for ${product.name}.` },
        { status: 400 },
      );
    }
  }

  try {
    const created = await placeOrder(data);
    const saved = await getOrderById(created.orderId);

    if (!saved) {
      return NextResponse.json(
        {
          orderId: created.orderId,
          confirmationToken: created.confirmationToken,
          total: created.total,
        },
        { status: 201 },
      );
    }

    return NextResponse.json(
      {
        orderId: saved.order.id,
        confirmationToken: created.confirmationToken,
        total: saved.order.total,
        order: saved.order,
      },
      { status: 201 },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not place the order.";
    return NextResponse.json({ error: friendlyError(message) }, { status: 400 });
  }
}
