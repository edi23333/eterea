"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { navLinks, site } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-ink/8 bg-cream/78 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-cream/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-8">
        <Link href="#pocetna" className="shrink-0" onClick={() => setOpen(false)}>
          <Image
            src={site.logo}
            alt="ETEREA – Masaža & Hidžama"
            width={605}
            height={413}
            priority
            className="h-20 w-auto object-contain brightness-[0.48] sm:h-24"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Glavna navigacija">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.72rem] uppercase tracking-[0.2em] text-ink/70 transition-colors duration-300 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="#kontakt">Zakaži termin</Button>
        </div>

        <button
          type="button"
          className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-ink lg:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className={`overflow-hidden border-t border-ink/8 bg-cream/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? "max-h-[80vh] opacity-100" : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-3 py-3 text-sm uppercase tracking-[0.18em] text-ink/80 transition-colors hover:bg-beige/50"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <Button href="#kontakt" className="w-full" onClick={() => setOpen(false)}>
              Zakaži termin
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
