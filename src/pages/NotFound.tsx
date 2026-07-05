import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-serif text-4xl text-ink-900 dark:text-mist-100">Page not found.</h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-500 dark:text-mist-300">
        The page you're looking for may have moved. Head back home or get in touch.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-mist-50 transition hover:bg-ink-800 dark:bg-mist-100 dark:text-ink-950 dark:hover:bg-mist-200"
      >
        Back to home
      </Link>
    </section>
  );
}
