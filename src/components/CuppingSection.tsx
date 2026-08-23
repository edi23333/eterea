import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TreatmentCard } from "@/components/ui/TreatmentCard";
import { cuppingTreatments } from "@/data/treatments";

export function CuppingSection() {
  return (
    <section
      id="cupping"
      className="relative scroll-mt-24 overflow-hidden bg-brown-deep py-24 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] pattern-geometric"
      />

      <Container className="relative">
        <SectionHeading title="Cupping" light />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cuppingTreatments.map((treatment, index) => (
            <TreatmentCard
              key={treatment.id}
              treatment={treatment}
              delay={index * 90}
              tone="cream"
            />
          ))}
        </div>
        <Reveal delay={180}>
          <p className="mx-auto mt-12 max-w-xl text-center text-sm leading-7 text-cream/60">
            Cupping se nježno uklapa uz masažu i hidžamu — prema tome kako se vi
            osjećate tog dana.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
