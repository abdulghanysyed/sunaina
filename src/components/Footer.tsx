import { Link } from "react-router-dom";
import { site } from "../lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-900/10 bg-mist-50 dark:border-mist-100/10 dark:bg-ink-950">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500/60 font-serif text-sm text-ink-900 dark:text-mist-100">
              SK
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-[15px] text-ink-900 dark:text-mist-100">{site.name}</span>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-ink-500 dark:text-mist-300">
                {site.tagline}
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500 dark:text-mist-300">
            A Chartered Accountancy practice in Hyderabad, delivering taxation, compliance, audit and advisory
            services with a modern, technology-driven approach.
          </p>
        </div>

        <div>
          <p className="eyebrow">Practice</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-500 dark:text-mist-300">
            <li>
              <Link className="transition hover:text-gold-600 dark:hover:text-gold-400" to="/services">
                Services
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-gold-600 dark:hover:text-gold-400" to="/about">
                About
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-gold-600 dark:hover:text-gold-400" to="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Office</p>
          <ul className="mt-4 space-y-1.5 text-sm text-ink-500 dark:text-mist-300">
            {site.addressLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li className="pt-1">
              <a className="transition hover:text-gold-600 dark:hover:text-gold-400" href={site.phoneHref}>
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="transition hover:text-gold-600 dark:hover:text-gold-400" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-900/10 dark:border-mist-100/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-ink-500 dark:text-mist-300 sm:flex-row">
          <span>© {year} {site.name}. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link className="transition hover:text-gold-600 dark:hover:text-gold-400" to="/privacy">
              Privacy
            </Link>
            <Link className="transition hover:text-gold-600 dark:hover:text-gold-400" to="/terms">
              Terms
            </Link>
            <a
              className="transition hover:text-gold-600 dark:hover:text-gold-400"
              href={site.linkedinHref}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
