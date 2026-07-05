import PageHero from "../components/PageHero";
import FounderCard from "../components/FounderCard";
import Reveal from "../components/Reveal";
import { principles } from "../lib/site";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About the firm"
        title="A modern practice for the way businesses operate today."
        description="Sunaina Khatri & Associates is a Chartered Accountancy practice based in Hyderabad, Telangana, committed to delivering practical, technology-enabled solutions in taxation, accounting, audit, corporate compliance and business advisory. The firm works closely with businesses and professionals to simplify regulatory requirements while supporting informed financial decision-making."
      />

      <section className="py-16">
        <FounderCard />
      </section>

      <section className="container-page pb-24">
        <Reveal>
          <p className="eyebrow">Principles</p>
          <h2 className="mt-4 font-serif text-3xl text-ink-900 dark:text-mist-100 sm:text-4xl">
            What guides the work.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, i) => (
            <Reveal key={principle.name} delay={i * 80}>
              <div className="card-surface h-full p-6">
                <h3 className="font-serif text-lg text-ink-900 dark:text-mist-100">{principle.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-mist-300">
                  {principle.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
