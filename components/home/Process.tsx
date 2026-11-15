import { Lines } from "@/components/ui/Lines";
import type { Messages } from "@/lib/i18n/messages";

/** How an engagement starts: four steps, numbered, no invented day counts. */
export function Process({ copy }: { copy: Messages["process"] }) {
  return (
    <div>
      <p className="label text-soft" data-reveal="">
        {copy.label}
      </p>
      <Lines className="display-m mt-5 max-w-[20ch]" lines={[copy.titleA, <em key="b">{copy.titleB}</em>]} />
      <ol className="mt-[clamp(2.5rem,6vh,4rem)] grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {copy.steps.map((step, index) => (
          <li key={step.title} className="border-t border-line pb-8 pt-5" data-reveal="" style={{ "--i": index } as React.CSSProperties}>
            <p className="flex items-center gap-3">
              <span className="time text-[0.95rem] text-soft">{`0${index + 1}`}</span>
              {index === 1 ? <span className="sun" aria-hidden="true" /> : null}
            </p>
            <h3 className="display-s mt-6">{step.title}</h3>
            <p className="mt-3 max-w-[22rem] text-[0.98rem] text-soft">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
