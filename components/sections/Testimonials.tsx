import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { getLocalizedTestimonials } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

interface TestimonialsProps {
  lang: Locale;
}

export function Testimonials({ lang }: TestimonialsProps) {
  const messages = getMessages(lang);
  const items = getLocalizedTestimonials(lang);

  return (
    <section aria-labelledby="testimonials-title">
      <div className="shell">
        <div className="relative border-x border-b border-line bg-canvas-2">
          <GridCrosshair position="bottom-left" />
          <GridCrosshair position="bottom-right" />
          <TestimonialsCarousel
            items={items}
            labels={{
              badge: messages.testimonials.badge,
              title: messages.testimonials.title,
              previous: messages.common.previous,
              next: messages.common.next,
            }}
          />
        </div>
      </div>
    </section>
  );
}
