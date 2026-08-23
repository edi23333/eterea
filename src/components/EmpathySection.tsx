import { Container } from "@/components/ui/Container";
import { GeometricPattern } from "@/components/ui/GeometricPattern";
import { Reveal } from "@/components/ui/Reveal";

export function EmpathySection() {
  return (
    <section className="relative overflow-hidden bg-cream py-28 md:py-36">
      <GeometricPattern className="opacity-[0.055]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-28 w-48 -translate-x-1/2 rounded-t-full border border-b-0 border-taupe/35"
      />

      <Container className="relative">
        <Reveal>
          <figure className="mx-auto max-w-3xl text-center">
            <span
              className="font-serif text-7xl leading-none text-taupe/70 md:text-8xl"
              aria-hidden="true"
            >
              “
            </span>
            <blockquote className="mt-2 font-serif text-2xl leading-relaxed text-ink sm:text-3xl md:text-[2.15rem] md:leading-[1.45]">
              Ako vam je tretman potreban, a trenutno ga ne možete priuštiti,
              slobodno dođite. Dogovorit ćemo se i bit će riješeno. 🤎
            </blockquote>
            <figcaption className="mt-10 text-sm uppercase tracking-[0.24em] text-sage">
              Briga o vama ne mora uvijek čekati.
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
