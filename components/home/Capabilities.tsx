import Link from "next/link";
import { Ground, GROUNDS } from "@/components/day/Ground";
import { Arrow, Lines } from "@/components/ui/Lines";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { clients, services } from "@/lib/services";

interface CapabilitiesProps {
  lang: Locale;
  messages: Messages;
}

/** Before dawn: the eight services as one typographic index, then who trusts the work. */
export function Capabilities({ lang, messages }: CapabilitiesProps) {
  const { capabilities } = messages;

  return (
    <Ground
      id="services"
      color={GROUNDS.aubergine}
      tone="dark"
      className="py-[clamp(5.5rem,15vh,11rem)]"
      aria-labelledby="capabilities-title"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <p className="label text-soft" data-reveal="">
              {capabilities.label}
            </p>
            <Lines
              id="capabilities-title"
              className="display-l mt-5"
              lines={[capabilities.titleA, <em key="b">{capabilities.titleB}</em>]}
            />
          </div>
          <Link href={`/${lang}/services`} className="link mb-2" data-reveal="">
            {capabilities.all}
            <Arrow />
          </Link>
        </div>

        <ol className="mt-[clamp(3rem,8vh,5.5rem)] border-b border-line">
          {services.map((service, index) => (
            <li key={service.id} data-reveal="" style={{ "--i": index % 4 } as React.CSSProperties}>
              <Link href={`/${lang}/services#${service.id}`} className="service-row group">
                <span className="time text-[0.95rem] text-soft">{service.index}</span>
                <span className="service-name display-m">{service.name[lang]}</span>
                <span className="hidden max-w-[30rem] text-[0.95rem] text-soft lg:block">{service.description[lang]}</span>
                <Arrow className="justify-self-end text-[1.3rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ol>

        <ClientsLine line={messages.clients.line} />
      </div>
    </Ground>
  );
}

/** The trusted-by line and marks, drawn in one ink so no logo shouts. */
export function ClientsLine({ line }: { line: string }) {
  return (
    <div className="mt-[clamp(4rem,10vh,7rem)] grid items-center gap-x-8 gap-y-8 lg:grid-cols-12" data-reveal="">
      <p className="text-[0.98rem] text-soft lg:col-span-4">{line}</p>
      <ul className="flex flex-wrap items-center gap-x-10 gap-y-6 lg:col-span-8 lg:justify-end">
        {clients.map((client) => (
          <li key={client.name}>
            <span
              role="img"
              aria-label={client.name}
              className="client-mark"
              style={
                {
                  "--mark": `url(${client.mark})`,
                  width: `${client.w * 0.82}px`,
                  height: `${client.h * 0.82}px`,
                } as React.CSSProperties
              }
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
