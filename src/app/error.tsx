"use client";

import { Button } from "@/components/ui/Button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="text-[0.7rem] uppercase tracking-[0.28em] text-sage">Greška</p>
      <h1 className="mt-4 font-serif text-5xl text-ink">Nešto je pošlo po zlu</h1>
      <p className="mt-4 leading-7 text-muted">
        Stranica se nije mogla učitati. Pokušajte ponovo ili se vratite na početnu.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button type="button" onClick={reset}>
          Pokušaj ponovo
        </Button>
        <Button href="/" variant="secondary">
          Nazad na početnu
        </Button>
      </div>
    </section>
  );
}
