import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata = {
  title: "Checkout",
};

export default function CheckoutPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <p className="text-xs uppercase tracking-[0.22em] text-gold">Cash on delivery</p>
      <h1 className="mt-3 font-serif text-5xl">Checkout</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Enter your delivery details. The order is created on the server, and prices are
        taken from the database, not from the browser.
      </p>
      <div className="mt-12">
        <CheckoutForm />
      </div>
    </section>
  );
}
