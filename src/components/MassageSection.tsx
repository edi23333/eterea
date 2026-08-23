import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TreatmentCard } from "@/components/ui/TreatmentCard";
import { massages } from "@/data/treatments";

export function MassageSection() {
  return (
    <section id="masaze" className="scroll-mt-24 py-24 md:py-28">
      <Container>
        <SectionHeading
          title="Masaže"
          subtitle="Pronađite tretman koji odgovara vašim potrebama."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {massages.map((treatment, index) => (
            <TreatmentCard
              key={treatment.id}
              treatment={treatment}
              delay={index * 90}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
