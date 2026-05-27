import { Check } from 'lucide-react';

import { VaccineTimelineMock } from './vaccine-timeline-mock';

const BULLETS = [
  'Protocolo de vacina automático com alertas de vencimento',
  'Anamnese completa: peso, alergias, patologias, medicações',
  'Histórico de banho, tosa, consulta, cirurgia e internação',
  'Lembretes automáticos via WhatsApp para o tutor',
] as const;

export function GintePetFichaPreview() {
  return (
    <section
      id="ficha-pet"
      className="scroll-mt-24 py-24"
      data-testid="ginte-pet-ficha-preview-section"
    >
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <VaccineTimelineMock />

          <div className="space-y-6" data-testid="ginte-pet-ficha-preview-text">
            <p
              className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase"
              data-testid="ginte-pet-ficha-preview-kicker"
            >
              FICHA COMPLETA DO PET
            </p>
            <h2
              className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl"
              data-testid="ginte-pet-ficha-preview-heading"
            >
              Cada pet com perfil, vacina e histórico próprios
            </h2>
            <p
              className="text-muted-foreground text-base/relaxed"
              data-testid="ginte-pet-ficha-preview-description"
            >
              Cadastro completo com raça, espécie, peso, alergias, ração preferida e foto. Protocolos
              de vacinação automáticos mostram as próximas doses. Prontuário compartilhado entre toda
              a equipe.
            </p>
            <ul className="space-y-3" data-testid="ginte-pet-ficha-preview-bullets">
              {BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <Check
                    className="text-primary mt-0.5 size-5 shrink-0"
                    aria-hidden
                  />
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
