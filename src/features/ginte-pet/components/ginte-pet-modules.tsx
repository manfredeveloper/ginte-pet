import type { ReactNode } from 'react';

import { modules, type GintePetModuleNumber } from '@/features/ginte-pet/content/modules';

import { GlyphCard } from './glyph-card';

const GLYPH_SVG_CLASS = 'size-7';

const GLYPHS: Record<GintePetModuleNumber, ReactNode> = {
  // Controle de comandas: mesa redonda com cadeiras
  '01': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <circle cx="16" cy="16" r="6" strokeWidth="1.2" />
      <line x1="16" y1="4" x2="16" y2="9" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="16" y1="23" x2="16" y2="28" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="4" y1="16" x2="9" y2="16" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="23" y1="16" x2="28" y2="16" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="16" cy="4" r="1.6" fill="currentColor" />
      <circle cx="16" cy="28" r="1.6" fill="currentColor" />
      <circle cx="4" cy="16" r="1.6" fill="currentColor" />
      <circle cx="28" cy="16" r="1.6" fill="currentColor" />
    </svg>
  ),
  // Frente de caixa e PDV: display + cifrão
  '02': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <rect x="5" y="6" width="22" height="16" rx="1.5" strokeWidth="1.2" />
      <line x1="5" y1="12" x2="27" y2="12" strokeWidth="1" />
      <path d="M 14 16 H 18 M 16 14 V 18 M 14 18 H 18" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="9" y1="26" x2="23" y2="26" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  // Painel da cozinha e bar: chama
  '03': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <path
        d="M 16 4 C 18 8 22 10 22 16 C 22 20 19 24 16 26 C 13 24 10 20 10 16 C 10 12 12 10 16 4 Z"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M 16 14 C 17 16 18.5 17 18.5 19.5 C 18.5 21.5 17 23 16 23.5 C 15 23 13.5 21.5 13.5 19.5 C 13.5 17.5 14.5 16.5 16 14 Z"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.2"
      />
    </svg>
  ),
  // Controle de delivery: moto
  '04': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <circle cx="8" cy="22" r="4" strokeWidth="1.2" />
      <circle cx="24" cy="22" r="4" strokeWidth="1.2" />
      <path
        d="M 12 22 L 18 22 L 22 14 L 17 14 M 22 14 L 26 18"
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect x="14" y="9" width="6" height="4" rx="1" strokeWidth="1.2" />
      <circle cx="8" cy="22" r="1.4" fill="currentColor" />
      <circle cx="24" cy="22" r="1.4" fill="currentColor" />
    </svg>
  ),
  // QR Code Delivery: pequeno qr-code estilizado
  '05': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <rect x="5" y="5" width="9" height="9" rx="1" strokeWidth="1.2" />
      <rect x="18" y="5" width="9" height="9" rx="1" strokeWidth="1.2" />
      <rect x="5" y="18" width="9" height="9" rx="1" strokeWidth="1.2" />
      <rect x="8" y="8" width="3" height="3" fill="currentColor" />
      <rect x="21" y="8" width="3" height="3" fill="currentColor" />
      <rect x="8" y="21" width="3" height="3" fill="currentColor" />
      <rect x="18" y="18" width="2" height="2" fill="currentColor" />
      <rect x="22" y="18" width="2" height="2" fill="currentColor" />
      <rect x="18" y="22" width="2" height="2" fill="currentColor" />
      <rect x="22" y="22" width="2" height="2" fill="currentColor" />
      <rect x="25" y="20" width="2" height="2" fill="currentColor" />
      <rect x="20" y="25" width="2" height="2" fill="currentColor" />
    </svg>
  ),
  // Painel do Entregador: pino de mapa
  '06': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <path
        d="M 16 4 C 21 4 25 8 25 13 C 25 19 16 28 16 28 C 16 28 7 19 7 13 C 7 8 11 4 16 4 Z"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="13" r="3" strokeWidth="1.2" />
      <circle cx="16" cy="13" r="1.2" fill="currentColor" />
    </svg>
  ),
};

export function GintePetModules() {
  return (
    <section id="modulos" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
            MÓDULOS PRINCIPAIS
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            Um sistema bom pra cachorro
          </h2>
          <p className="text-muted-foreground text-base/relaxed">
            Uma plataforma única para agenda, prontuário, vacinas, hospedagem, banho e tosa —
            integrada ao fiscal e financeiro do pet shop.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((module, idx) => (
            <GlyphCard
              key={module.number}
              number={module.number}
              title={module.title}
              description={module.description}
              kicker="Módulo"
              glyph={GLYPHS[module.number]}
              index={idx}
              testId={`ginte-pet-module-${module.number}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
