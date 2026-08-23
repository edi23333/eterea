import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { formatPrice, shortOrderId } from "@/lib/format";
import { isAdminSupabaseConfigured } from "@/lib/env";
import { getOrderById } from "@/lib/orders";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Order confirmation",
};

export default async function OrderConfirmationPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  if (!isAdminSupabaseConfigured()) {
    notFound();
  }

  const { id } = await params;
  const { token } = await searchParams;

  if (!token) {
    notFound();
  }

  const saved = await getOrderById(id);

  if (!saved || saved.confirmationToken !== token) {
    notFound();
  }

  const { order } = saved;

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 md:px-8">
      <p className="text-xs uppercase tracking-[0.22em] text-gold">Order received</p>
      <h1 className="mt-4 font-serif text-5xl">Thank you for your order!</h1>
      <p className="mt-4 text-muted">
        We will call you to confirm delivery. Please have cash ready when the order arrives.
      </p>

      <div className="mt-10 rounded-sm bg-paper p-6">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">
          Order number {shortOrderId(order.id)}
        </p>
        <p className="mt-2 text-sm text-muted">Full ID: {order.id}</p>
        <div className="mt-6 grid gap-4 text-sm md:grid-cols-2">
          <div>
            <p className="text-muted">Delivery information</p>
            <p className="mt-2 leading-7">
              {order.customer_name}
              <br />
              {order.customer_phone}
              <br />
              {order.shipping_address}
              <br />
              {order.shipping_city} {order.shipping_postal_code}
            </p>
          </div>
          <div>
            <p className="text-muted">Payment</p>
            <p className="mt-2 leading-7">
              Cash on delivery
              <br />
              Status: {order.status}
              <br />
              Total: {formatPrice(order.total)}
            </p>
          </div>
        </div>
        <ul className="mt-6 space-y-3 border-t border-ink/8 pt-5">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between gap-4 text-sm">
              <span>
                {item.product?.name ?? "Product"} × {item.quantity}
              </span>
              <span>{formatPrice(item.unit_price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-sm bg-cream px-4 py-3 text-sm leading-6">
          Cash on delivery notice: you pay the order total in cash when the package is
          delivered. No payment is collected online.
        </p>
      </div>

      <div className="mt-10">
        <Button href="/products">Continue shopping</Button>
      </div>
    </section>
  );
}
