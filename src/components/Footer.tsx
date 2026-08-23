"use client";

import { usePathname } from "next/navigation";
import { navLinks, site } from "@/data/site";

export function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t border-ink/8 bg-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-serif text-2xl tracking-[0.16em] text-ink">{site.name}</p>
          <p className="mt-1 text-[0.7rem] uppercase tracking-[0.2em] text-muted">
            {site.tagline}
          </p>
          <p className="mt-5 max-w-xs font-serif text-xl leading-8 text-ink/80">
            {site.headline}
          </p>
        </div>

        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.22em] text-sage">
            Navigacija
          </p>
          <nav className="mt-5 flex flex-col gap-3" aria-label="Podnožje">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors duration-300 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.22em] text-sage">Kontakt</p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-muted">
            <a
              href={site.phoneHref}
              className="transition-colors duration-300 hover:text-ink"
            >
              {site.phoneDisplay}
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-300 hover:text-ink"
            >
              {site.instagramHandle}
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-ink/8 px-5 py-5 text-center text-xs tracking-[0.08em] text-muted">
        © 2026 Eterea. Sva prava zadržana.
      </div>
    </footer>
  );
}
