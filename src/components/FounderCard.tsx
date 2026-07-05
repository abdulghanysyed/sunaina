import { site } from "../lib/site";
import Reveal from "./Reveal";

export default function FounderCard() {
  return (
    <Reveal className="container-page">
      <div className="card-surface flex flex-col items-start gap-8 p-8 sm:flex-row sm:items-center sm:p-10">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-forest-800 to-ink-900 font-serif text-2xl text-mint-400 ring-1 ring-mist-100/10">
          SK
        </div>
        <div>
          <p className="eyebrow">Founder</p>
          <h3 className="mt-2 font-serif text-2xl text-ink-900 dark:text-mist-100">CA Sunaina Khatri</h3>
          <p className="mt-1 text-sm">
            <span className="text-gold-600 dark:text-gold-400">ACA</span>
            <span className="px-2 text-ink-500 dark:text-mist-300">|</span>
            <span className="text-ink-500 dark:text-mist-300">B.Com</span>
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-500 dark:text-mist-300">
            Sunaina Khatri &amp; Associates is committed to delivering reliable and practical solutions in taxation,
            accounting, audit and compliance. The firm combines professional expertise with technology-driven
            processes to support businesses and professionals in navigating their financial and regulatory
            responsibilities.
          </p>
          <a
            href={site.linkedinHref}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-ink-900 underline decoration-gold-500/60 underline-offset-4 transition hover:text-gold-600 dark:text-mist-100 dark:hover:text-gold-400"
          >
            Connect on LinkedIn
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>
    </Reveal>
  );
}
