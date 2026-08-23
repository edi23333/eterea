"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatDate, formatPrice, shortOrderId } from "@/lib/format";
import { ORDER_STATUSES, type Order, type OrderStatus } from "@/lib/types";

export function OrdersTable({ orders }: { orders: Order[] }) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function changeStatus(orderId: string, status: OrderStatus) {
    setError("");
    setPendingId(orderId);

    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        setError(payload.error || "Could not update the order.");
        return;
      }

      router.refresh();
    } catch {
      setError("Could not update the order.");
    } finally {
      setPendingId(null);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-sm bg-paper px-6 py-12 text-center">
        <p className="font-serif text-3xl">No orders yet</p>
        <p className="mt-3 text-muted">Place a test order from the shop to see it here.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex justify-end">
        <button
          type="button"
          onClick={logout}
          className="text-xs uppercase tracking-[0.16em] text-muted hover:text-gold"
        >
          Sign out
        </button>
      </div>
      {error ? <p className="mb-4 text-sm text-red-700">{error}</p> : null}
      <div className="space-y-6">
        {orders.map((order) => (
          <article key={order.id} className="rounded-sm bg-paper p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gold">
                  Order {shortOrderId(order.id)}
                </p>
                <h2 className="mt-2 font-serif text-3xl">{order.customer_name}</h2>
                <p className="mt-2 text-sm text-muted">{formatDate(order.created_at)}</p>
              </div>
              <select
                value={order.status}
                disabled={pendingId === order.id}
                onChange={(event) => changeStatus(order.id, event.target.value as OrderStatus)}
                className="rounded-full border border-ink/12 bg-white px-4 py-2 text-xs uppercase tracking-[0.16em]"
              >
                {ORDER_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <dl className="mt-6 grid gap-4 text-sm md:grid-cols-2">
              <div>
                <dt className="text-muted">Phone</dt>
                <dd>{order.customer_phone}</dd>
              </div>
              <div>
                <dt className="text-muted">Email</dt>
                <dd>{order.customer_email}</dd>
              </div>
              <div className="md:col-span-2">
                <dt className="text-muted">Address</dt>
                <dd>
                  {order.shipping_address}, {order.shipping_city} {order.shipping_postal_code}
                </dd>
              </div>
            </dl>
            <ul className="mt-6 space-y-2 border-t border-ink/8 pt-5 text-sm">
              {order.items.map((item) => (
                <li key={item.id} className="flex justify-between gap-4">
                  <span>
                    {item.product?.name ?? "Product"} × {item.quantity}
                  </span>
                  <span>{formatPrice(item.unit_price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-right font-medium">Total {formatPrice(order.total)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
