import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { media } from "@/data/site";

export function About() {
  return (
    <section className="relative overflow-hidden bg-ivory py-24 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-24 w-px -translate-x-1/2 bg-taupe/40"
      />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] shadow-soft lg:max-w-none">
              <div className="group relative aspect-[4/5] bg-beige">
                <Image
                  src={media.about.src}
                  alt={media.about.alt}
                  fill
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                  sizes="(min-width: 1024px) 38vw, 90vw"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-[0.7rem] uppercase tracking-[0.28em] text-sage">
              Masaža • Hidžama • Wellness
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-ink md:text-5xl">
              Vrijeme za vas.
            </h2>
            <span className="mt-5 block h-px w-14 bg-taupe/70" aria-hidden="true" />
            <div className="mt-6 max-w-xl space-y-5 text-base leading-8 text-muted">
              <p>
                U Eterei vrijeme usporava. Dolazite u prostor stvoren za odmor, nježnu
                brigu o tijelu i trenutke u kojima ništa ne treba žuriti.
              </p>
              <p>
                Svakom gostu pristupamo individualno — pažljivo slušamo, prilagođavamo
                ritam tretmana i čuvamo mirnu, čistu atmosferu u kojoj se lako
                opustiti.
              </p>
              <p>
                Profesionalnost nam je u tihim detaljima: toplini dočeka, urednom
                prostoru i tretmanu koji je posvećen vama.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
