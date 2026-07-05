import { Link } from "react-router-dom";
import { services, site } from "../lib/site";
import Reveal from "../components/Reveal";
import FounderCard from "../components/FounderCard";

const snapshot = [
  { label: "GST", value: "Filings on time", icon: "📊" },
  { label: "Income Tax", value: "Return-ready", icon: "📄" },
  { label: "Audit", value: "Assurance depth", icon: "🛡️" },
  { label: "ROC", value: "Annual filings", icon: "🏛️" },
];

const differentiators = [
  {
    title: "Technology-Driven Processes",
    description: "Workflows, document handling and reviews built on modern tools that compress turnaround and remove ambiguity.",
  },
  {
    title: "Responsive Communication",
    description: "Direct access to the people handling your file, with written advice — no chasing, no surprises.",
  },
  {
    title: "Professional Expertise",
    description: "Engagements led by qualified Chartered Accountants with current regulatory and procedural depth.",
  },
  {
    title: "Practical Solutions",
    description: "Recommendations sized to your business — compliant first, then optimised for cost and effort.",
  },
];

export default function Home() {
  return (
    <>
      <section className="container-page relative overflow-hidden pt-16 sm:pt-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-mint-500/10 blur-3xl dark:bg-mint-500/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-forest-600/15 blur-3xl"
        />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <Reveal>
            <h1 className="max-w-xl font-serif text-4xl leading-[1.15] text-ink-900 dark:text-mist-100 sm:text-5xl lg:text-[3.4rem]">
              Simplifying <span className="text-mint-600 dark:text-mint-400">Tax</span>, Compliance{" "}
              <span className="block">
                &amp; <em className="font-serif italic text-gold-500">Business Finance</em>.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-500 dark:text-mist-300">
              Professional services in GST, Income Tax, Audit, Accounting and Advisory for businesses and
              professionals — delivered with a modern, technology-driven approach.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-mist-50 transition hover:bg-ink-800 dark:bg-mist-100 dark:text-ink-950 dark:hover:bg-mist-200"
              >
                Contact Us
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                </svg>
              </Link>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-900/15 px-6 py-3 text-sm font-medium text-ink-900 transition hover:border-mint-500 hover:text-mint-600 dark:border-mist-100/15 dark:text-mist-100 dark:hover:border-mint-400 dark:hover:text-mint-400"
              >
                <span aria-hidden>💬</span> WhatsApp Us
              </a>
            </div>

            <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
              {[
                ["ICAI", "Compliant"],
                ["Pan-India", "Practice"],
                ["Modern", "Workflows"],
              ].map(([term, desc]) => (
                <div key={term}>
                  <dt className="font-serif text-lg text-ink-900 dark:text-mist-100">{term}</dt>
                  <dd className="text-xs text-ink-500 dark:text-mist-300">{desc}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={150}>
            <div className="card-surface relative p-6">
              <div className="flex items-center justify-between">
                <p className="font-serif text-base text-ink-900 dark:text-mist-100">Practice Snapshot</p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-mint-600 dark:text-mint-400">
                  <span className="h-1.5 w-1.5 animate-glow rounded-full bg-mint-500" />
                  Live
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {snapshot.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-ink-900/10 bg-mist-50/60 p-4 dark:border-mist-100/10 dark:bg-white/[0.02]"
                  >
                    <span className="text-lg" aria-hidden>
                      {item.icon}
                    </span>
                    <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-ink-500 dark:text-mist-300">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm text-ink-900 dark:text-mist-100">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <p className="eyebrow">Why work with us</p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.2] text-ink-900 dark:text-mist-100 sm:text-4xl">
              A considered approach to your numbers.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-500 dark:text-mist-300">
              We pair professional rigour with modern tooling so that compliance becomes a quiet, predictable part
              of running your business.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {differentiators.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="card-surface h-full p-6">
                  <h3 className="font-serif text-lg text-ink-900 dark:text-mist-100">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-mist-300">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Practice Areas</p>
              <h2 className="mt-4 font-serif text-3xl text-ink-900 dark:text-mist-100 sm:text-4xl">
                Six disciplines, one standard.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm text-ink-900 underline decoration-gold-500/60 underline-offset-4 transition hover:text-gold-600 dark:text-mist-100 dark:hover:text-gold-400"
            >
              View all
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
              </svg>
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 60}>
              <Link
                to="/services"
                className="card-surface group flex h-full flex-col justify-between p-6 transition hover:border-gold-500/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-ink-900 dark:text-mist-100">{service.name}</h3>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-ink-500 transition group-hover:translate-x-0.5 group-hover:text-gold-500 dark:text-mist-300"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500 dark:text-mist-300">{service.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24">
        <FounderCard />
      </section>

      <section className="container-page pb-24">
        <Reveal>
          <div className="overflow-hidden rounded-xl2 bg-gradient-to-br from-forest-900 to-forest-800 px-8 py-16 text-center sm:px-16">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mint-400">Let's talk</p>
            <h2 className="mx-auto mt-4 max-w-lg font-serif text-3xl text-mist-50 sm:text-4xl">
              Plan the next quarter — calmly.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-mist-200/80">
              Whether it's a fresh registration, an upcoming audit, or quiet ongoing compliance — start with a
              structured conversation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="rounded-full bg-gold-500 px-6 py-3 text-sm font-medium text-ink-950 transition hover:bg-gold-400"
              >
                Contact Us
              </Link>
              <Link
                to="/services"
                className="rounded-full border border-mist-100/25 px-6 py-3 text-sm font-medium text-mist-50 transition hover:border-mist-100/50"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
