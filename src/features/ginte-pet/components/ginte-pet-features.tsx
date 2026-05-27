import type { ReactNode } from 'react';

import { features, type GintePetFeatureNumber } from '@/features/ginte-pet/content/features';

import { GlyphCard } from './glyph-card';

const GLYPH_SVG_CLASS = 'size-7';

const GLYPHS: Record<GintePetFeatureNumber, ReactNode> = {
  // Documentos fiscais: papel com selo
  '01': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <path d="M 8 4 H 20 L 24 8 V 28 H 8 Z" strokeWidth="1.2" strokeLinejoin="round" />
      <line x1="11" y1="13" x2="21" y2="13" strokeWidth="1" />
      <line x1="11" y1="17" x2="21" y2="17" strokeWidth="1" />
      <line x1="11" y1="21" x2="17" y2="21" strokeWidth="1" />
      <circle cx="22" cy="22" r="3" strokeWidth="1.2" />
      <path
        d="M 20 22 L 22 23.5 L 24 21"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  // Gestão financeira: moeda + linha
  '02': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <circle cx="12" cy="14" r="7" strokeWidth="1.2" />
      <path
        d="M 14 11 H 11 C 10 11 9.5 12 10.5 12.8 L 13.5 14.5 C 14.5 15.3 14 16.5 13 16.5 L 10 16.5"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="12" y1="9" x2="12" y2="11" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="12" y1="17" x2="12" y2="19" strokeWidth="1.2" strokeLinecap="round" />
      <polyline
        points="20,24 23,22 26,25 29,21"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="23" cy="22" r="0.9" fill="currentColor" />
      <circle cx="26" cy="25" r="0.9" fill="currentColor" />
      <circle cx="29" cy="21" r="0.9" fill="currentColor" />
    </svg>
  ),
  // Controle de estoque: caixas empilhadas
  '03': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <rect x="5" y="14" width="10" height="10" strokeWidth="1.2" />
      <rect x="17" y="14" width="10" height="10" strokeWidth="1.2" />
      <rect x="11" y="4" width="10" height="10" strokeWidth="1.2" />
      <line x1="11" y1="9" x2="21" y2="9" strokeWidth="0.8" />
      <line x1="5" y1="19" x2="15" y2="19" strokeWidth="0.8" />
      <line x1="17" y1="19" x2="27" y2="19" strokeWidth="0.8" />
    </svg>
  ),
  // Painel do Contador: pasta com check
  '04': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <path
        d="M 5 9 L 5 25 C 5 26 6 27 7 27 L 25 27 C 26 27 27 26 27 25 L 27 12 C 27 11 26 10 25 10 L 15 10 L 13 7 L 7 7 C 6 7 5 8 5 9 Z"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M 12 18 L 15 21 L 21 14"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  // Gestão inteligente: dashboard com gráfico
  '05': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <rect x="4" y="6" width="24" height="20" rx="1.5" strokeWidth="1.2" />
      <line x1="4" y1="11" x2="28" y2="11" strokeWidth="0.8" />
      <rect x="7" y="15" width="3" height="8" fill="currentColor" />
      <rect x="12" y="18" width="3" height="5" fill="currentColor" fillOpacity="0.7" />
      <rect x="17" y="13" width="3" height="10" fill="currentColor" />
      <rect x="22" y="16" width="3" height="7" fill="currentColor" fillOpacity="0.5" />
    </svg>
  ),
  // Frete por KM + PIX: pin + zigzag
  '06': (
    <svg className={GLYPH_SVG_CLASS} viewBox="0 0 32 32" fill="none" stroke="currentColor">
      <path
        d="M 4 22 L 10 16 L 16 22 L 22 14 L 28 20"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="16" r="1.4" fill="currentColor" />
      <circle cx="16" cy="22" r="1.4" fill="currentColor" />
      <circle cx="22" cy="14" r="1.4" fill="currentColor" />
      <path
        d="M 22 7 L 24 4 L 24 7 L 26 4 L 22 11 L 22 7 Z"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.3"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export function GintePetFeatures() {
  return (
    <section id="recursos" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
            RECURSOS COMPLETOS
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            Recursos pensados pra pet shop e vet
          </h2>
          <p className="text-muted-foreground text-base/relaxed">
            Tudo o que seu pet shop precisa pra cuidar de bicho com organização: internação, tags,
            delivery, fiscal e Painel do Contador integrados.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <GlyphCard
              key={feature.number}
              number={feature.number}
              title={feature.title}
              description={feature.description}
              kicker="Recurso"
              glyph={GLYPHS[feature.number]}
              index={idx}
              testId={`ginte-pet-feature-${feature.number}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
