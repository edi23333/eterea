import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[80vh] max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-8">
        <div className="animate-fade-up">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Handmade in small batches</p>
          <h1 className="mt-6 font-serif text-5xl leading-tight md:text-7xl">
            Jewelry that feels like moonlight
          </h1>
          <p className="mt-6 max-w-md text-base leading-8 text-muted">
            Quiet silver, soft gold, and pieces made to be worn every day. Luna is a small
            studio for people who prefer lasting things.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/products">Shop the collection</Button>
            <Button href="/#about" variant="secondary">
              Our story
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-paper animate-fade-up delay-150">
          <Image
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=80"
            alt="Gold necklace on a cream surface"
            fill
            priority
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
