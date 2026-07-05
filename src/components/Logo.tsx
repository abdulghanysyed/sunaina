import { Link } from "react-router-dom";
import { site } from "../lib/site";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500/60 font-serif text-sm text-ink-900 dark:text-mist-100 transition group-hover:border-gold-500">
        SK
      </span>
      <span className="leading-tight">
        <span className="block font-serif text-[15px] text-ink-900 dark:text-mist-100">{site.name}</span>
        <span className="block text-[10px] uppercase tracking-[0.16em] text-ink-500 dark:text-mist-300">
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
