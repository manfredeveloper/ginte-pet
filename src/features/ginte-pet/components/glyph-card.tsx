import type { CSSProperties, ReactNode } from 'react';

import { Card } from '@/components/ui/card';

type Props = {
  number: string;
  title: string;
  description: string;
  kicker: string;
  glyph: ReactNode;
  index: number;
  testId: string;
};

export function GlyphCard({ number, title, description, kicker, glyph, index, testId }: Props) {
  return (
    <Card
      className="animate-fade-in-up hover:border-primary/40 group/feature relative gap-0 overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1"
      style={{ '--stagger': index } as CSSProperties}
      data-testid={testId}
    >
      <div
        aria-hidden
        className="from-primary/0 via-primary/50 group-hover/feature:via-primary/80 pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r to-transparent transition-opacity duration-300"
      />

      <span
        aria-hidden
        className="text-foreground/4 group-hover/feature:text-primary/8 pointer-events-none absolute -right-3 -bottom-12 font-mono text-[10rem] leading-none font-bold tabular-nums transition-colors duration-300 select-none"
      >
        {number}
      </span>

      <div className="relative p-8">
        <div className="flex items-start justify-between gap-4">
          <span
            aria-hidden
            className="text-primary border-primary/25 bg-primary/5 group-hover/feature:border-primary/50 group-hover/feature:bg-primary/10 inline-flex size-12 items-center justify-center rounded-lg border transition-colors duration-300"
          >
            {glyph}
          </span>
          <p className="text-muted-foreground/60 font-mono text-[0.65rem] tracking-[0.3em] uppercase">
            {kicker} / {number}
          </p>
        </div>

        <div className="mt-8 space-y-3">
          <h3 className="text-foreground text-xl font-semibold tracking-[-0.01em]">{title}</h3>
          <p className="text-muted-foreground text-sm/relaxed">{description}</p>
        </div>
      </div>
    </Card>
  );
}
