"use client";

import { useRouter } from "next/navigation";

export function CategoryFilter({
  categories,
  active,
}: {
  categories: string[];
  active: string;
}) {
  const router = useRouter();

  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => {
        const isActive = category === active;

        return (
          <button
            key={category}
            type="button"
            onClick={() => {
              const query = category === "All" ? "/products" : `/products?category=${category}`;
              router.push(query);
            }}
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors ${
              isActive
                ? "bg-ink text-cream"
                : "border border-ink/12 text-ink/70 hover:border-gold hover:text-gold"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
