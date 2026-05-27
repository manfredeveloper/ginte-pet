import { Check } from 'lucide-react';

import { DashboardMock } from './dashboard-mock';

const BULLETS = [
  'Faturamento, ticket médio e nº de atendimentos atualizados em tempo real',
  'Ranking de banho, tosa, consulta, vacinação e internação',
  'Distribuição por serviço, espécie atendida e canal (loja · delivery · domicílio)',
  'Relatórios personalizáveis para fechamento e contador',
] as const;

export function GintePetDashboardPreview() {
  return (
    <section id="dashboard" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
              GESTÃO INTELIGENTE
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
              Decisões baseadas no que tá acontecendo agora
            </h2>
            <p className="text-muted-foreground text-base/relaxed">
              Dashboard com gráficos e relatórios simples de interpretar, em tempo real. Veja
              atendimentos do dia, vendas de ração, ranking de tosadores e custo médio por pet.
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
          <DashboardMock />
        </div>
      </div>
    </section>
  );
}
