import { Check } from 'lucide-react';

import { DeliveryBoardMock } from './delivery-board-mock';

const BULLETS = [
  'Lista de hospedados com baia, tutor, data de check-in e check-out',
  'Status visíveis: aguardando, hospedado, check-out hoje',
  'Observações da estadia (medicação, ração própria, incompatibilidade)',
  'Resumo do dia: ocupação, baias livres, saídas e entradas em uma tela',
] as const;

export function GintePetDeliveryPreview() {
  return (
    <section id="delivery" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <DeliveryBoardMock />
          <div className="space-y-6">
            <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
              HOSPEDAGEM · CHECK-IN & CHECK-OUT
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
              A pousada dos pets em uma tela
            </h2>
            <p className="text-muted-foreground text-base/relaxed">
              Controle de pets hospedados com baia, data e observações da estadia. Saídas do dia, novas
              entradas e ocupação da casa visíveis sem precisar abrir mais nada.
            </p>
            <ul className="space-y-3">
              {BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <Check className="text-primary mt-0.5 size-5 shrink-0" />
                  <span className="text-muted-foreground text-sm/relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
