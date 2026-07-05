import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <section className="container-page pt-20 pb-4 sm:pt-28">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.15] text-ink-900 dark:text-mist-100 sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-500 dark:text-mist-300">{description}</p>
        )}
      </Reveal>
    </section>
  );
}
