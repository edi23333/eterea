import { CartView } from "@/components/cart/CartView";

export const metadata = {
  title: "Cart",
};

export default function CartPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <p className="text-xs uppercase tracking-[0.22em] text-gold">Your selection</p>
      <h1 className="mt-3 font-serif text-5xl">Cart</h1>
      <div className="mt-12">
        <CartView />
      </div>
    </section>
  );
}
