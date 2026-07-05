import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { site } from "../lib/site";

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="container-page py-16">
        <Reveal className="card-surface max-w-2xl space-y-4 p-8 text-sm leading-relaxed text-ink-500 dark:text-mist-300">
          <p>
            {site.name} collects only the information you choose to share through our contact form, email or
            WhatsApp — typically your name, contact details and a description of the engagement you'd like to
            discuss.
          </p>
          <p>
            This information is used solely to respond to your enquiry and, where an engagement proceeds, to
            deliver the agreed professional services. We do not sell or share your personal data with third
            parties, except where required to comply with applicable law or professional regulations.
          </p>
          <p>
            Any documents or financial information shared with the firm during an engagement are held in
            confidence, consistent with the professional and ethical standards of the Institute of Chartered
            Accountants of India (ICAI).
          </p>
          <p>For questions about this policy, write to {site.email}.</p>
        </Reveal>
      </section>
    </>
  );
}
