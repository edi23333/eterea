import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export function Contact() {
  return (
    <section id="kontakt" className="scroll-mt-24 bg-ivory py-24 md:py-28">
      <Container>
        <SectionHeading
          title="Vaš trenutak mira počinje ovdje."
          subtitle="Za termine i dodatne informacije obratite nam se putem poruke ili telefona."
        />

        <div className="mx-auto mt-14 grid max-w-3xl gap-5 sm:grid-cols-2">
          <Reveal>
            <article className="rounded-3xl bg-paper px-7 py-8 shadow-soft">
              <p className="text-[0.7rem] uppercase tracking-[0.22em] text-sage">
                Instagram
              </p>
              <p className="mt-3 font-serif text-2xl text-ink">
                {site.instagramHandle}
              </p>
            </article>
          </Reveal>
          <Reveal delay={100}>
            <article className="rounded-3xl bg-paper px-7 py-8 shadow-soft">
              <p className="text-[0.7rem] uppercase tracking-[0.22em] text-sage">
                Telefon
              </p>
              <p className="mt-3 font-serif text-2xl text-ink">{site.phoneDisplay}</p>
            </article>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <InstagramIcon className="mr-2 h-4 w-4" />
              Instagram
            </Button>
            <Button
              href={site.phoneHref}
              variant="secondary"
              className="w-full sm:w-auto"
            >
              <Phone className="mr-2 h-4 w-4" strokeWidth={1.5} />
              Pozovi
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
