import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { services, site } from "../lib/site";

type FormState = {
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  message: string;
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const serviceSlug = searchParams.get("service");
  const serviceName = useMemo(
    () => services.find((s) => s.slug === serviceSlug)?.name,
    [serviceSlug]
  );

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    message: serviceName ? `I'd like to discuss an engagement for ${serviceName}.` : "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [sent, setSent] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function validate(): boolean {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Please share your name.";
    if (!form.email.trim() && !form.phone.trim()) {
      next.email = "Add an email or phone so we can reach you.";
    } else if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      next.email = "That email doesn't look right.";
    }
    if (!form.message.trim()) next.message = "Briefly describe what you need.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildBody() {
    const lines = [
      `Name: ${form.name}`,
      form.email && `Email: ${form.email}`,
      form.phone && `Phone: ${form.phone}`,
      form.preferredDate && `Preferred date: ${form.preferredDate}`,
      "",
      form.message,
    ].filter(Boolean);
    return lines.join("\n");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(
      `Enquiry from ${form.name}${serviceName ? ` — ${serviceName}` : ""}`
    );
    const body = encodeURIComponent(buildBody());
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  function handleWhatsapp() {
    const text = encodeURIComponent(`${buildBody()}\n\n— via website`);
    window.open(`${site.whatsappHref}?text=${text}`, "_blank", "noreferrer");
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start with a conversation."
        description="Share a brief on what you're working through. We'll respond within one working day."
      />

      <section className="container-page py-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <form onSubmit={handleSubmit} className="card-surface space-y-5 p-8" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" error={errors.name}>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Full name"
                    className={inputClass}
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </Field>
                <Field label="Phone">
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="+91"
                    className={inputClass}
                  />
                </Field>
                <Field label="Preferred date (optional)">
                  <input
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) => update("preferredDate", e.target.value)}
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Message" error={errors.message}>
                <textarea
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Briefly describe the engagement, business type and timeline."
                  rows={5}
                  className={inputClass}
                />
              </Field>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-mist-50 transition hover:bg-ink-800 dark:bg-mist-100 dark:text-ink-950 dark:hover:bg-mist-200"
                >
                  Contact Us
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsapp}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-900/15 px-6 py-3 text-sm font-medium text-ink-900 transition hover:border-mint-500 hover:text-mint-600 dark:border-mist-100/15 dark:text-mist-100 dark:hover:border-mint-400 dark:hover:text-mint-400"
                >
                  <span aria-hidden>💬</span> WhatsApp instead
                </button>
              </div>
              {sent && (
                <p role="status" className="text-sm text-mint-600 dark:text-mint-400">
                  Your email app should now be open with your message ready to send.
                </p>
              )}
            </form>
          </Reveal>

          <Reveal delay={120} className="space-y-4">
            <InfoRow label="Phone">
              <a href={site.phoneHref} className="hover:text-gold-600 dark:hover:text-gold-400">
                {site.phoneDisplay}
              </a>
            </InfoRow>
            <InfoRow label="Email">
              <a href={`mailto:${site.email}`} className="hover:text-gold-600 dark:hover:text-gold-400">
                {site.email}
              </a>
            </InfoRow>
            <InfoRow label="Office">
              <address className="not-italic leading-relaxed">
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </InfoRow>
            <InfoRow label="Hours">
              <span>{site.hours}</span>
            </InfoRow>

            <div className="card-surface overflow-hidden">
              <a
                href={site.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="block px-5 pt-4 text-xs text-ink-900 underline decoration-gold-500/60 underline-offset-4 dark:text-mist-100"
              >
                Open in Maps ↗
              </a>
              <iframe
                title="Office location map"
                src={site.mapsEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="mt-3 h-56 w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

const inputClass =
  "w-full rounded-lg border border-ink-900/15 bg-transparent px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-500/50 dark:border-mist-100/15 dark:text-mist-100 dark:placeholder:text-mist-300/40 transition focus:border-gold-500";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-mist-300">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="card-surface flex items-start gap-4 p-5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-500/10 text-gold-600 dark:text-gold-400">
        <span className="text-[10px] font-semibold uppercase">{label[0]}</span>
      </div>
      <div className="text-sm text-ink-900 dark:text-mist-100">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-mist-300">
          {label}
        </p>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  );
}
