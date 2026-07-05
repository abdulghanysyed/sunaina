import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { site } from "../lib/site";

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Engagement" />
      <section className="container-page py-16">
        <Reveal className="card-surface max-w-2xl space-y-4 p-8 text-sm leading-relaxed text-ink-500 dark:text-mist-300">
          <p>
            Enquiries submitted through this website are informal and do not, by themselves, create a
            client-professional relationship. A formal engagement with {site.name} begins only once scope, fees
            and terms have been agreed in writing.
          </p>
          <p>
            All advice is provided in accordance with the standards and code of conduct prescribed by the
            Institute of Chartered Accountants of India (ICAI), and is based on the facts and documents made
            available at the time of the engagement.
          </p>
          <p>
            Content on this website is for general informational purposes and should not be relied upon as a
            substitute for specific professional advice.
          </p>
          <p>For engagement-specific terms, please contact us at {site.email}.</p>
        </Reveal>
      </section>
    </>
  );
}
