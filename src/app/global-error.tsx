"use client";

import "./globals.css";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="bs">
      <body className="flex min-h-screen items-center justify-center bg-[#f6f1e8] px-5 text-[#3a2e27]">
        <section className="max-w-xl text-center">
          <h1 className="font-serif text-5xl">Nešto je pošlo po zlu</h1>
          <p className="mt-4 leading-7 text-[#7a6c61]">
            Stranica se nije mogla učitati. Pokušajte ponovo.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#3f322a] px-7 py-3 text-sm uppercase tracking-[0.14em] text-[#f6f1e8]"
          >
            Pokušaj ponovo
          </button>
        </section>
      </body>
    </html>
  );
}
