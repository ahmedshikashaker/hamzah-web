import { ReactNode } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";

interface CtaBandProps {
  eyebrow?: string;
  title: ReactNode;
  body?: string;
  action: ReactNode;
}

/** Inset brand panel used to close a page section with one clear action. */
export function CtaBand({ eyebrow, title, body, action }: CtaBandProps) {
  return (
    <section className="py-8 lg:py-12">
      <div className="shell">
        <Reveal distance={32}>
          <div className="bg-band noise relative overflow-hidden rounded-[36px] px-7 py-12 text-white shadow-float sm:px-12 lg:px-16 lg:py-16">
            <div aria-hidden="true" className="grid-lines-light mask-radial pointer-events-none absolute inset-0 opacity-60" />
            <BrandMark
              variant="outline"
              strokeWidth={1}
              className="pointer-events-none absolute -bottom-24 -end-16 w-[460px] max-w-none text-white/[0.08] rtl:-scale-x-100"
            />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                {eyebrow ? <Eyebrow tone="inverse">{eyebrow}</Eyebrow> : null}
                <h2 className={`${eyebrow ? "mt-5" : ""} text-[clamp(1.75rem,1.15rem+1.9vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em]`}>
                  {title}
                </h2>
                {body ? <p className="lead mt-4 max-w-2xl text-white/70">{body}</p> : null}
              </div>
              <div className="lg:col-span-4 lg:justify-self-end">{action}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
