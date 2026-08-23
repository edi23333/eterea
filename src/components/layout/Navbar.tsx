"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/providers/CartProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/#about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="font-serif text-2xl tracking-[0.18em] text-ink">
          LUNA
        </Link>

        <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.22em] md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-ink/70 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/cart" className="text-ink/70 transition-colors hover:text-gold">
            Cart ({itemCount})
          </Link>
        </nav>

        <button
          type="button"
          className="text-xs uppercase tracking-[0.18em] md:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div className="border-t border-ink/8 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-sm uppercase tracking-[0.18em]">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/cart" onClick={() => setOpen(false)}>
              Cart ({itemCount})
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
