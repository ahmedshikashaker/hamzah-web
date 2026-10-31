import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyButton } from "@/components/ui/CopyButton";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ArrowUpRightIcon, BehanceIcon, LinkedInIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { siteConfig } from "@/lib/site";

interface ContactProps {
  lang: Locale;
  sectionId?: string;
  badgeText?: string;
  title?: string;
  subtitle?: string;
  defaultServiceType?: string;
  defaultMessage?: string;
  productName?: string;
  /** Editorial section index shown in the eyebrow (homepage only). */
  index?: string;
}

export function Contact({
  lang,
  sectionId = "contact",
  badgeText,
  title,
  subtitle,
  defaultServiceType = "",
  defaultMessage = "",
  productName,
  index,
}: ContactProps) {
  const messages = getMessages(lang);
  const copy = messages.contact;
  const resolvedBadge = badgeText ?? copy.badge;
  const resolvedTitle = title ?? copy.title;
  const resolvedSubtitle = subtitle ?? (copy.subtitle || undefined);
  const titleId = `${sectionId}-title`;

  const channels = [
    {
      key: "email",
      label: copy.email,
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
      Icon: MailIcon,
    },
    {
      key: "phone",
      label: copy.phone,
      value: siteConfig.contact.phone,
      href: `tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`,
      Icon: PhoneIcon,
    },
    { key: "location", label: copy.location, value: siteConfig.contact.location, href: undefined, Icon: MapPinIcon },
  ];

  return (
    <section id={sectionId} aria-labelledby={titleId} className="relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-40 start-[-10%] h-[520px] w-[520px] rounded-full bg-lavender-400/15 blur-[130px]" />
        <div className="absolute -top-20 end-[-8%] h-[420px] w-[420px] rounded-full bg-gold-400/10 blur-[120px]" />
      </div>

      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal distance={12}>
              <Eyebrow index={index}>{resolvedBadge}</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 id={titleId} className="display-2 mt-5 text-ink">
                {resolvedTitle}
              </h2>
            </Reveal>
            {resolvedSubtitle ? (
              <Reveal delay={0.1}>
                <p className="lead mt-5 max-w-lg text-muted">{resolvedSubtitle}</p>
              </Reveal>
            ) : null}

            <Reveal delay={0.14} className="mt-12">
              <h3 className="sr-only">{copy.infoTitle}</h3>
              <ul className="border-y border-line">
                {channels.map(({ key, label, value, href, Icon }) => (
                  <li key={key} className="flex items-center gap-3 border-b border-line py-5 last:border-b-0">
                    {href ? (
                      <a href={href} className="group flex min-w-0 flex-1 items-center gap-5 rounded-xl">
                        <ChannelIcon Icon={Icon} />
                        <ChannelText label={label} value={value} ltr={key === "phone"} />
                        <ArrowUpRightIcon
                          size={18}
                          className="ms-auto shrink-0 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink rtl:-scale-x-100"
                        />
                      </a>
                    ) : (
                      <div className="flex min-w-0 flex-1 items-center gap-5">
                        <ChannelIcon Icon={Icon} />
                        <ChannelText label={label} value={value} />
                      </div>
                    )}
                    {key === "email" ? (
                      <CopyButton value={value} label={messages.common.copyEmail} copiedLabel={messages.common.copied} />
                    ) : null}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.18} className="mt-10 flex items-center gap-5">
              <span className="text-sm font-semibold text-ink-2">{copy.followUs}</span>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
              <div className="flex items-center gap-2">
                {[
                  { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
                  { href: siteConfig.social.behance, label: "Behance", Icon: BehanceIcon },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (${messages.common.opensInNewTab})`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink-2 transition-[color,background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-on-primary"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={0.1} distance={36}>
            <div className="relative rounded-[32px] border border-line bg-surface p-6 shadow-lift sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent"
              />
              <ContactForm
                lang={lang}
                copy={copy}
                defaultServiceType={defaultServiceType}
                defaultMessage={defaultMessage}
                productName={productName}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ChannelIcon({ Icon }: { Icon: (props: { size?: number; className?: string }) => React.ReactNode }) {
  return (
    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-plum-700/[0.07] text-accent-text transition-colors duration-300 group-hover:bg-primary group-hover:text-on-primary dark:bg-white/[0.06]">
      <Icon size={19} />
    </span>
  );
}

function ChannelText({ label, value, ltr = false }: { label: string; value: string; ltr?: boolean }) {
  return (
    <span className="min-w-0">
      <span className="eyebrow block text-muted">{label}</span>
      <span dir={ltr ? "ltr" : undefined} className="mt-2 block truncate text-lg font-semibold tracking-[-0.01em] text-ink">
        {value}
      </span>
    </span>
  );
}
