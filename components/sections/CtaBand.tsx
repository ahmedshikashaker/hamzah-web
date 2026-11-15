import { ReactNode } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { Reveal } from "@/components/motion/Reveal";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { Eyebrow } from "@/components/ui/SectionHeading";

interface CtaBandProps {
  eyebrow?: string;
  title: ReactNode;
  body?: string;
  action: ReactNode;
}

/** High-contrast institutional Aubergine panel aligned to the Swiss architectural grid. */
export function CtaBand({ eyebrow, title, body, action }: CtaBandProps) {
  return (
    <section>
      <div className="shell">
        <Reveal distance={20}>
          <div className="relative overflow-hidden border-x border-b border-[#2f213f] bg-[#170f20] px-6 py-12 text-[#f6f1fb] sm:px-10 lg:px-14 lg:py-16">
            <GridCrosshair position="bottom-left" className="text-lavender-400/50" />
            <GridCrosshair position="bottom-right" className="text-lavender-400/50" />
            <BrandMark
              variant="outline"
              strokeWidth={1}
              className="pointer-events-none absolute -bottom-24 -end-16 w-[420px] max-w-none text-lavender-400/[0.06] rtl:-scale-x-100"
            />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                {eyebrow ? <Eyebrow tone="inverse">{eyebrow}</Eyebrow> : null}
                <h2
                  className={`${
                    eyebrow ? "mt-4" : ""
                  } text-[clamp(1.75rem,1.15rem+1.8vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.035em] text-white`}
                >
                  {title}
                </h2>
                {body ? <p className="lead mt-4 max-w-2xl text-night-300">{body}</p> : null}
              </div>
              <div className="lg:col-span-4 lg:justify-self-end">{action}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
