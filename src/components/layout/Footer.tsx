"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="mt-auto border-t border-ink/8 bg-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-serif text-2xl tracking-[0.16em]">Luna Jewelry</p>
          <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
            Quiet, handmade pieces inspired by moonlight and the people we gift them to.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Visit</p>
          <p className="mt-4 text-sm leading-7 text-muted">
            Ferhadija 12
            <br />
            71000 Sarajevo
            <br />
            Bosnia and Herzegovina
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Shop</p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-muted">
            <Link href="/products" className="hover:text-gold">
              All products
            </Link>
            <Link href="/products?category=Necklaces" className="hover:text-gold">
              Necklaces
            </Link>
            <Link href="/products?category=Earrings" className="hover:text-gold">
              Earrings
            </Link>
            <Link href="/cart" className="hover:text-gold">
              Cart
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-ink/8 px-5 py-5 text-center text-xs uppercase tracking-[0.16em] text-muted">
        © {new Date().getFullYear()} Luna Jewelry
      </div>
    </footer>
  );
}
