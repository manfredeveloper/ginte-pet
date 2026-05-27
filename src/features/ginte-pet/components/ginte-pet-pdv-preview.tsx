import { Check } from 'lucide-react';

import { PdvMock } from './pdv-mock';

const BULLETS = [
  'Perfil do pet com raça, peso, alergias e tutor sempre à mão',
  'Carteira de vacinação com status em-dia/próxima/atrasada destacado',
  'Check-list de atendimento de hoje · banho, tosa, vacina, ração no mesmo lugar',
  'Total da visita fechado direto na ficha, sem trocar de tela',
] as const;

export function GintePetPdvPreview() {
  return (
    <section id="pdv" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
              FICHA DO PET · ATENDIMENTO
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
              Tudo do pet em uma ficha só
            </h2>
            <p className="text-muted-foreground text-base/relaxed">
              Perfil completo do animal — raça, peso, alergias, vacinas e tutor — junto com o
              atendimento do dia. O banho-tosa e a vacinação vivem na mesma tela do prontuário
              veterinário.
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
          <PdvMock />
        </div>
      </div>
    </section>
  );
}
