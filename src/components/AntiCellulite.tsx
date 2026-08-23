import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { antiCellulite } from "@/data/treatments";

export function AntiCellulite() {
  return (
    <section className="bg-ivory py-24 md:py-28">
      <Container>
        <SectionHeading title="Anticelulitni tretmani" />
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-10">
          {antiCellulite.map((category, categoryIndex) => (
            <Reveal key={category.id} delay={categoryIndex * 120}>
              <div>
                <h3 className="text-center font-serif text-3xl text-ink">
                  {category.title}
                </h3>
                <div className="mt-8 grid gap-5">
                  {category.packages.map((item) => (
                    <article
                      key={`${category.id}-${item.sessions}`}
                      className="group relative overflow-hidden rounded-3xl bg-paper px-6 py-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:px-8"
                    >
                      {item.savings ? (
                        <span className="absolute right-5 top-5 rounded-full bg-sage/12 px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-sage">
                          Ušteda
                        </span>
                      ) : null}
                      <div className="flex flex-wrap items-end justify-between gap-4 pr-16">
                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] text-muted">
                            {item.sessions === 1
                              ? "1 tretman"
                              : `${item.sessions} tretmana`}
                          </p>
                          {item.savings ? (
                            <p className="mt-2 text-sm text-sage">
                              Ušteda {item.savings} KM
                            </p>
                          ) : null}
                        </div>
                        <p className="font-serif text-4xl leading-none text-ink">
                          {item.price} KM
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
