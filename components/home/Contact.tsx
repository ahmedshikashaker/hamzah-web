import { Ground, GROUNDS } from "@/components/day/Ground";
import { ContactForm } from "@/components/forms/ContactForm";
import { CopyButton } from "@/components/ui/CopyButton";
import { ArrowOut, Lines } from "@/components/ui/Lines";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { siteConfig } from "@/lib/site";

interface ContactProps {
  lang: Locale;
  copy: Messages["contact"];
  /** Headline lines; defaults to the home page's "Tell us tonight." */
  title?: [string, string];
  subtitle?: string;
  /** Product demo mode. */
  productName?: string;
  defaultMessage?: string;
  id?: string;
  /** Show the clock label ("05:47 · Tomorrow") and count this as the next dawn. */
  dawn?: boolean;
}

/** 05:47 again. The day closes where it began, and the next one starts with a brief. */
export function Contact({ lang, copy, title, subtitle, productName, defaultMessage, id = "contact", dawn = true }: ContactProps) {
  const [a, b] = title ?? [copy.titleA, copy.titleB];
  const titleId = `${id}-title`;

  return (
    <Ground
      id={id}
      color={GROUNDS.dawn}
      tone="light"
      time={dawn ? copy.time : undefined}
      className="scroll-mt-0 py-[clamp(5.5rem,15vh,11rem)]"
      aria-labelledby={titleId}
    >
      <div className="shell grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {dawn ? (
            <p className="label flex items-center gap-3" data-reveal="">
              <span className="sun" aria-hidden="true" />
              <span className="time text-[1.05rem] tracking-normal">{copy.time}</span>
              <span className="text-soft">{copy.label}</span>
            </p>
          ) : null}
          <Lines id={titleId} className={`display-l ${dawn ? "mt-6" : ""}`} lines={[a, <em key="b">{b}</em>]} />
          <p className="body-l mt-7 max-w-[30rem] text-soft" data-reveal="">
            {subtitle ?? copy.subtitle}
          </p>

          <dl className="mt-12 max-w-[30rem] text-[0.98rem]" data-reveal="">
            <div className="flex items-baseline justify-between gap-4 border-t border-line py-3.5">
              <dt className="text-soft">{copy.email}</dt>
              <dd className="flex items-baseline gap-4">
                <a href={`mailto:${siteConfig.contact.email}`} className="latin-sans font-semibold">
                  {siteConfig.contact.email}
                </a>
                <CopyButton value={siteConfig.contact.email} label={copy.copy} copiedLabel={copy.copied} />
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-line py-3.5">
              <dt className="text-soft">{copy.phone}</dt>
              <dd>
                <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`} className="font-semibold">
                  <span dir="ltr" className="latin-sans">
                    {siteConfig.contact.phone}
                  </span>
                </a>
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-line py-3.5">
              <dt className="text-soft">{copy.location}</dt>
              <dd className="latin-sans font-semibold">{siteConfig.contact.location}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-y border-line py-3.5">
              <dt className="text-soft">{copy.elsewhere}</dt>
              <dd className="flex gap-6 font-semibold">
                <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="latin-sans inline-flex items-center gap-1.5">
                  LinkedIn <ArrowOut />
                </a>
                <a href={siteConfig.social.behance} target="_blank" rel="noopener noreferrer" className="latin-sans inline-flex items-center gap-1.5">
                  Behance <ArrowOut />
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-3" data-reveal="">
          <ContactForm
            lang={lang}
            copy={copy}
            productName={productName}
            defaultServiceType={productName ? "Product Demo" : ""}
            defaultMessage={defaultMessage}
          />
        </div>
      </div>
    </Ground>
  );
}
