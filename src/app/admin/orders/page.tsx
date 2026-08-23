import { OrdersTable } from "@/components/admin/OrdersTable";
import { SetupNotice } from "@/components/ui/SetupNotice";
import { getAdminSession } from "@/lib/auth/admin";
import { isAdminSupabaseConfigured } from "@/lib/env";
import { getOrders } from "@/lib/orders";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin orders",
};

export default async function AdminOrdersPage() {
  const isAdmin = await getAdminSession();

  if (!isAdmin) {
    return null;
  }

  if (!isAdminSupabaseConfigured()) {
    return <SetupNotice message="Admin Supabase keys are not configured." />;
  }

  const orders = await getOrders();

  return (
    <section className="mx-auto max-w-4xl px-5 py-16 md:px-8">
      <p className="text-xs uppercase tracking-[0.22em] text-gold">Development</p>
      <h1 className="mt-3 font-serif text-5xl">Orders</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Customer details stay off the public site. This page is protected by a development
        password and reads orders through the server-side service role.
      </p>
      <div className="mt-10">
        <OrdersTable orders={orders} />
      </div>
    </section>
  );
}
