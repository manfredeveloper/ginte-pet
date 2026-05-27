'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faq } from '@/features/ginte-pet/content/faq';

export function GintePetFaq() {
  return (
    <section id="perguntas-frequentes" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
            DÚVIDAS FREQUENTES
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="text-muted-foreground text-base/relaxed">
            Respostas diretas sobre cadastro, vacinas, internações e operação do Ginte Pet.
          </p>
        </div>

        <Accordion type="single" collapsible className="mx-auto mt-12 max-w-2xl">
          {faq.map((item, idx) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-left" data-testid={`ginte-pet-faq-item-${idx}`}>
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm/relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
