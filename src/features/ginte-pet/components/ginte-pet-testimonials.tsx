import { testimonials } from '@/features/ginte-pet/content/testimonials';

import { TestimonialsCarousel } from './testimonials-carousel';

const half = Math.ceil(testimonials.length / 2);
const rowTop = testimonials.slice(0, half);
const rowBottom = testimonials.slice(half);

export function GintePetTestimonials() {
  return (
    <section
      id="depoimentos"
      className="scroll-mt-24 overflow-hidden py-24"
      data-testid="ginte-pet-testimonials"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
            QUEM USA, RECOMENDA
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            Pet shops, vets e hospedagens que escolheram o Ginte Pet
          </h2>
          <p className="text-muted-foreground text-base/relaxed">
            Operação com bichinho na recepção, em casas que conhecem o ritmo do sábado de banho e
            do plantão de emergência.
          </p>
        </div>
      </div>

      <div className="mt-16 space-y-6 mask-[linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <TestimonialsCarousel items={rowTop} direction="forward" />
        <TestimonialsCarousel items={rowBottom} direction="backward" />
      </div>
    </section>
  );
}
