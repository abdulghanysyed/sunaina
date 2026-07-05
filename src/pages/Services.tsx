import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { services } from "../lib/site";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Practice Areas"
        title="Considered, technical, calmly delivered."
        description="Each engagement is scoped, documented and reviewed against current regulatory guidance — so you receive advice you can act on with confidence."
      />

      <section className="container-page py-16">
        <div className="space-y-4">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 60}>
              <div
                id={service.slug}
                className="card-surface grid gap-6 p-8 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10"
              >
                <div className="flex items-baseline gap-4 sm:flex-col sm:items-start sm:gap-1">
                  <span className="text-xs text-ink-500 dark:text-mist-300">
                    {service.number}
                  </span>
                  <h2 className="font-serif text-2xl text-ink-900 dark:text-mist-100 sm:text-3xl">
                    {service.name}
                  </h2>
                </div>

                <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p className="max-w-md text-sm leading-relaxed text-ink-500 dark:text-mist-300">
                      {service.summary}
                    </p>
                    <Link
                      to={`/contact?service=${service.slug}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm text-ink-900 underline decoration-gold-500/60 underline-offset-4 transition hover:text-gold-600 dark:text-mist-100 dark:hover:text-gold-400"
                    >
                      Discuss an engagement
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                      </svg>
                    </Link>
                  </div>

                  <ul className="flex flex-wrap gap-x-4 gap-y-2 sm:flex-col sm:gap-1.5 sm:border-l sm:border-ink-900/10 sm:pl-6 sm:dark:border-mist-100/10">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="flex items-center gap-2 text-xs text-ink-500 dark:text-mist-300"
                      >
                        <span className="h-[1px] w-3 bg-gold-500" />
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
