import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { media } from "@/data/site";
import { royalTreatment } from "@/data/treatments";

export function RoyalTreatment() {
  return (
    <section className="relative overflow-hidden py-24 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8rem] top-16 h-80 w-80 rounded-full border border-taupe/30"
      />

      <Container>
        <Reveal>
          <div className="grid overflow-hidden rounded-[2rem] bg-ivory shadow-soft lg:grid-cols-2">
            <div className="flex flex-col justify-center px-7 py-12 sm:px-10 lg:px-14 lg:py-16">
              <p className="inline-flex w-fit items-center rounded-full border border-sage/30 bg-sage/10 px-4 py-1.5 text-[0.68rem] uppercase tracking-[0.26em] text-sage">
                Premium tretman
              </p>
              <h2 className="mt-6 font-serif text-4xl leading-tight text-ink md:text-5xl">
                {royalTreatment.name} 👑
              </h2>
              <div className="mt-8 flex flex-wrap items-end gap-8">
                <p>
                  <span className="block font-serif text-6xl leading-none text-ink">
                    {royalTreatment.price} KM
                  </span>
                </p>
                <p className="pb-1 text-xs uppercase tracking-[0.22em] text-sage">
                  {royalTreatment.duration}
                </p>
              </div>
              <p className="mt-8 text-sm uppercase tracking-[0.18em] text-muted">
                Kompletan tretman koji uključuje
              </p>
              <ul className="mt-5 space-y-3 text-base leading-7 text-ink/85">
                {royalTreatment.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Button href="#kontakt" className="w-full sm:w-auto">
                  Rezerviši svoj tretman
                </Button>
              </div>
            </div>

            <div className="group relative min-h-[320px] bg-beige lg:min-h-full">
              <Image
                src={media.royal.src}
                alt={media.royal.alt}
                fill
                className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                sizes="(min-width: 1024px) 46vw, 100vw"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
