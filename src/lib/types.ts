export const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  stock: number;
  created_at: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
  name: string;
  imageUrl: string;
  // Display-only price. Checkout never sends this to the server.
  displayPrice: number;
};

export type CustomerInput = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  note?: string;
};

export type OrderItemInput = {
  productId: string;
  quantity: number;
};

export type CreateOrderRequest = {
  customer: CustomerInput;
  items: OrderItemInput[];
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  product?: Pick<Product, "name" | "image_url" | "category"> | null;
};

export type Order = {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_postal_code: string;
  note: string | null;
  total: number;
  status: OrderStatus;
  created_at: string;
  items: OrderItem[];
};

export type PublicOrder = Omit<Order, "customer_email"> & {
  customer_email?: string;
};
