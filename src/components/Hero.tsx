import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { Container } from "@/components/ui/Container";
import { GeometricPattern } from "@/components/ui/GeometricPattern";
import { media, site } from "@/data/site";

export function Hero() {
  return (
    <section id="pocetna" className="relative scroll-mt-24 overflow-hidden">
      <GeometricPattern className="opacity-[0.05]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full border border-taupe/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-10 h-56 w-56 rounded-full bg-beige/40 blur-3xl"
      />

      <Container className="relative grid min-h-[calc(100vh-5.5rem)] items-center gap-14 py-16 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="animate-fade-up">
          <p className="text-[0.7rem] uppercase tracking-[0.28em] text-sage">
            {site.tagline}
          </p>
          <h1 className="mt-5 max-w-xl font-serif text-[2.7rem] leading-[1.12] text-ink sm:text-5xl md:text-6xl lg:text-[4.15rem]">
            {site.headline}
          </h1>
          <p className="mt-6 max-w-md text-base leading-8 text-muted md:text-lg">
            Masaža & hidžama za trenutke odmora, njege i ravnoteže.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#masaze">Pogledaj tretmane</Button>
            <Button href="#kontakt" variant="secondary">
              Kontaktiraj nas
            </Button>
          </div>
        </div>

        <div className="relative animate-fade-up delay-150 mx-auto w-full max-w-md lg:max-w-none">
          <ArchFrame className="group">
            <div className="relative aspect-[4/5] bg-beige">
              <Image
                src={media.hero.src}
                alt={media.hero.alt}
                fill
                priority
                className="object-cover object-[center_20%] transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                sizes="(min-width: 1024px) 42vw, 90vw"
              />
            </div>
          </ArchFrame>
        </div>
      </Container>
    </section>
  );
}
