import Link from "next/link";

const categories = [
  {
    name: "Necklaces",
    description: "Fine chains and small pendants",
    href: "/products?category=Necklaces",
  },
  {
    name: "Earrings",
    description: "Studs and quiet details",
    href: "/products?category=Earrings",
  },
  {
    name: "Rings",
    description: "Minimal bands made to stack",
    href: "/products?category=Rings",
  },
  {
    name: "Bracelets",
    description: "Soft metal and moon charms",
    href: "/products?category=Bracelets",
  },
];

export function Categories() {
  return (
    <section className="bg-paper/70">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <p className="text-xs uppercase tracking-[0.22em] text-gold">Categories</p>
        <h2 className="mt-3 font-serif text-4xl">Shop by shape</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="rounded-sm border border-ink/8 bg-cream p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-gold/40"
            >
              <h3 className="font-serif text-2xl">{category.name}</h3>
              <p className="mt-3 text-sm text-muted">{category.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
