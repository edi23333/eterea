import type { Treatment } from "@/data/treatments";
import { treatmentIcons } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

type TreatmentCardProps = {
  treatment: Treatment;
  delay?: number;
  tone?: "light" | "cream";
};

export function TreatmentCard({
  treatment,
  delay = 0,
  tone = "light",
}: TreatmentCardProps) {
  const Icon = treatmentIcons[treatment.icon];
  const surface = tone === "cream" ? "bg-cream" : "bg-paper";

  return (
    <Reveal delay={delay} className="h-full">
      <article
        className={`group flex h-full flex-col rounded-3xl ${surface} p-7 shadow-soft transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-beige/70 text-brown transition-colors duration-500 group-hover:bg-sage/15 group-hover:text-sage">
            <Icon className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
          </div>
          <p className="font-serif text-2xl text-ink">{treatment.price} KM</p>
        </div>
        <h3 className="mt-6 font-serif text-2xl leading-snug text-ink">
          {treatment.name}
        </h3>
        {treatment.duration ? (
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-sage">
            {treatment.duration}
          </p>
        ) : null}
        <p className="mt-4 text-sm leading-7 text-muted">{treatment.description}</p>
      </article>
    </Reveal>
  );
}
