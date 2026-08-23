import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { Order, OrderItem, OrderStatus } from "@/lib/types";

type OrderRow = Omit<Order, "items" | "total"> & { total: number | string };
type OrderItemRow = Omit<OrderItem, "unit_price" | "product"> & {
  unit_price: number | string;
  products?: { name: string; image_url: string; category: string } | null;
};

function toOrder(row: OrderRow, items: OrderItem[]): Order {
  return {
    ...row,
    total: Number(row.total),
    items,
  };
}

function toOrderItem(row: OrderItemRow): OrderItem {
  const related = Array.isArray(row.products) ? row.products[0] : row.products;

  return {
    id: row.id,
    order_id: row.order_id,
    product_id: row.product_id,
    quantity: row.quantity,
    unit_price: Number(row.unit_price),
    product: related ?? null,
  };
}

async function getOrderItems(orderIds: string[]) {
  if (orderIds.length === 0) {
    return [];
  }

  const supabase = createAdminSupabaseClient();
  const { data, error } = await supabase
    .from("order_items")
    .select("id, order_id, product_id, quantity, unit_price, products(name, image_url, category)")
    .in("order_id", orderIds);

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as unknown as OrderItemRow[]).map(toOrderItem);
}

export async function getOrderById(id: string) {
  const supabase = createAdminSupabaseClient();
  const { data, error } = await supabase
    .from("orders")
    .select(
      "id, customer_name, customer_email, customer_phone, shipping_address, shipping_city, shipping_postal_code, note, total, status, confirmation_token, created_at",
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    return null;
  }

  const items = await getOrderItems([id]);
  return {
    order: toOrder(data as OrderRow, items),
    confirmationToken: (data as { confirmation_token: string }).confirmation_token,
  };
}

export async function getOrders() {
  const supabase = createAdminSupabaseClient();
  const { data, error } = await supabase
    .from("orders")
    .select(
      "id, customer_name, customer_email, customer_phone, shipping_address, shipping_city, shipping_postal_code, note, total, status, created_at",
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const rows = (data ?? []) as OrderRow[];
  const items = await getOrderItems(rows.map((row) => row.id));

  return rows.map((row) =>
    toOrder(
      row,
      items.filter((item) => item.order_id === row.id),
    ),
  );
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const supabase = createAdminSupabaseClient();
  const { data, error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", id)
    .select("id, status")
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function placeOrder(input: {
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    note?: string;
  };
  items: { productId: string; quantity: number }[];
}) {
  const supabase = createAdminSupabaseClient();

  // The database function reads live product prices and stock.
  // It ignores any price or total the browser might have calculated.
  const { data, error } = await supabase.rpc("place_order", {
    p_customer_name: input.customer.name,
    p_customer_email: input.customer.email,
    p_customer_phone: input.customer.phone,
    p_shipping_address: input.customer.address,
    p_shipping_city: input.customer.city,
    p_shipping_postal_code: input.customer.postalCode,
    p_note: input.customer.note ?? "",
    p_items: input.items,
  });

  if (error) {
    throw new Error(error.message);
  }

  const result = Array.isArray(data) ? data[0] : data;

  if (!result) {
    throw new Error("The order could not be created.");
  }

  return {
    orderId: result.order_id as string,
    confirmationToken: result.confirmation_token as string,
    total: Number(result.order_total),
  };
}
