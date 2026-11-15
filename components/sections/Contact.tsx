import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyButton } from "@/components/ui/CopyButton";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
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
    {
      key: "location",
      label: copy.location,
      value: siteConfig.contact.location,
      href: undefined,
      Icon: MapPinIcon,
    },
  ];

  return (
    <section id={sectionId} aria-labelledby={titleId}>
      <div className="shell">
        <div className="relative grid border-x border-b border-line bg-canvas lg:grid-cols-12">
          <GridCrosshair position="bottom-left" />
          <GridCrosshair position="bottom-right" />

          {/* Left 5-Col Institutional Dispatch Column */}
          <div className="flex flex-col justify-between border-b border-line p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-e lg:p-14">
            <div>
              <Reveal distance={12}>
                <Eyebrow index={index}>{resolvedBadge}</Eyebrow>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 id={titleId} className="display-2 mt-4 text-ink">
                  {resolvedTitle}
                </h2>
              </Reveal>
              {resolvedSubtitle ? (
                <Reveal delay={0.1}>
                  <p className="lead mt-4 max-w-lg text-muted">{resolvedSubtitle}</p>
                </Reveal>
              ) : null}

              <Reveal delay={0.14} className="mt-10">
                <h3 className="sr-only">{copy.infoTitle}</h3>
                <ul className="divide-y divide-line border border-line bg-surface">
                  {channels.map(({ key, label, value, href, Icon }) => (
                    <li key={key} className="flex items-center gap-3 px-4 py-4">
                      {href ? (
                        <a href={href} className="group flex min-w-0 flex-1 items-center gap-4">
                          <ChannelIcon Icon={Icon} />
                          <ChannelText label={label} value={value} ltr={key === "phone"} />
                          <ArrowUpRightIcon
                            size={16}
                            className="ms-auto shrink-0 text-muted transition-colors group-hover:text-ink rtl:-scale-x-100"
                          />
                        </a>
                      ) : (
                        <div className="flex min-w-0 flex-1 items-center gap-4">
                          <ChannelIcon Icon={Icon} />
                          <ChannelText label={label} value={value} />
                        </div>
                      )}
                      {key === "email" ? (
                        <CopyButton
                          value={value}
                          label={messages.common.copyEmail}
                          copiedLabel={messages.common.copied}
                        />
                      ) : null}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.18} className="mt-10 flex items-center justify-between border-t border-line pt-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                {copy.followUs}
              </span>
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
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line bg-surface text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right 7-Col Intake Form */}
          <Reveal className="bg-surface p-6 sm:p-10 lg:col-span-7 lg:p-14" delay={0.08} distance={20}>
            <ContactForm
              lang={lang}
              copy={copy}
              defaultServiceType={defaultServiceType}
              defaultMessage={defaultMessage}
              productName={productName}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ChannelIcon({
  Icon,
}: {
  Icon: (props: { size?: number; className?: string }) => React.ReactNode;
}) {
  return (
    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-line bg-canvas text-ink transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-canvas">
      <Icon size={16} />
    </span>
  );
}

function ChannelText({ label, value, ltr = false }: { label: string; value: string; ltr?: boolean }) {
  return (
    <span className="min-w-0">
      <span className="eyebrow block text-muted">{label}</span>
      <span
        dir={ltr ? "ltr" : undefined}
        className="mt-1 block truncate text-sm font-semibold tracking-[-0.01em] text-ink sm:text-base"
      >
        {value}
      </span>
    </span>
  );
}
