import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-serif text-5xl text-ink">Stranica nije pronađena</h1>
      <p className="mt-4 leading-7 text-muted">
        Ova stranica ne postoji ili više nije dostupna.
      </p>
      <div className="mt-8">
        <Button href="/">Nazad na početnu</Button>
      </div>
    </section>
  );
}
