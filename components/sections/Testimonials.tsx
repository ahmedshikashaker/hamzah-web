import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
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
    <section aria-labelledby="testimonials-title" className="relative bg-canvas-2 py-24 lg:py-32">
      <div className="shell">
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
    </section>
  );
}
