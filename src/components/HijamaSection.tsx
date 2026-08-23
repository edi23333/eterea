import { Container } from "@/components/ui/Container";
import { GeometricPattern } from "@/components/ui/GeometricPattern";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TreatmentCard } from "@/components/ui/TreatmentCard";
import { hijamaTreatments } from "@/data/treatments";

export function HijamaSection() {
  return (
    <section
      id="hidjama"
      className="relative scroll-mt-24 overflow-hidden bg-beige/55 py-24 md:py-28"
    >
      <GeometricPattern className="opacity-[0.045]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 h-20 w-36 -translate-x-1/2 rounded-t-full border border-b-0 border-brown/15"
      />

      <Container className="relative">
        <SectionHeading
          title="Hidžama"
          subtitle="Tradicionalni tretman uz individualan pristup."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {hijamaTreatments.map((treatment, index) => (
            <TreatmentCard
              key={treatment.id}
              treatment={treatment}
              delay={index * 90}
              tone="cream"
            />
          ))}
        </div>
        <Reveal delay={200}>
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-7 text-muted">
            Tretmane hidžame pruža stručna osoba, uz individualan razgovor o vašim
            potrebama.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
