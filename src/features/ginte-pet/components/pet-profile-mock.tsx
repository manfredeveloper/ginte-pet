import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export function PetProfileMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 relative gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-pet-pet-profile-mock"
    >
      <CardHeader
        className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3"
        data-testid="ginte-pet-pet-profile-header"
      >
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Ficha do Pet
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-4 p-5">
        {/* Pet identity row */}
        <div className="flex items-center gap-4">
          <div
            className="bg-primary/10 border-primary/20 flex size-16 shrink-0 items-center justify-center rounded-full border-2"
            aria-hidden
          >
            <PawGlyph />
          </div>
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="text-foreground text-lg font-semibold leading-tight">Thor</p>
            <p className="text-muted-foreground font-mono text-[0.6rem] tracking-[0.15em] uppercase">
              Golden Retriever · Macho · 3 anos
            </p>
            <p className="text-muted-foreground text-sm">Ana Beatriz Santos</p>
          </div>
        </div>

        <Separator />

        {/* Próximas vacinas */}
        <div className="space-y-2">
          <p className="text-muted-foreground/80 font-mono text-[0.55rem] tracking-[0.25em] uppercase">
            Próximas vacinas
          </p>
          <ul className="space-y-1.5">
            <li
              className="border-border/60 bg-card/40 flex items-center justify-between gap-3 rounded-md border px-3 py-1.5"
              data-testid="ginte-pet-pet-profile-vaccine-v10"
            >
              <span className="text-foreground/90 text-[0.7rem] font-medium">V10</span>
              <span className="text-muted-foreground/60 font-mono text-[0.6rem] tracking-tight">
                vence em 15 dias
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-amber-500/30 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[0.5rem] tracking-[0.15em] text-amber-700 uppercase dark:text-amber-300">
                <span className="size-1.5 rounded-full bg-amber-500" />
                Atenção
              </span>
            </li>
            <li
              className="border-border/60 bg-card/40 flex items-center justify-between gap-3 rounded-md border px-3 py-1.5"
              data-testid="ginte-pet-pet-profile-vaccine-antirrabica"
            >
              <span className="text-foreground/90 text-[0.7rem] font-medium">Antirrábica</span>
              <span className="text-muted-foreground/60 font-mono text-[0.6rem] tracking-tight">
                em dia
              </span>
              <span className="border-primary/30 bg-primary/15 text-primary inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[0.5rem] tracking-[0.15em] uppercase">
                <span className="bg-primary size-1.5 rounded-full" />
                Em dia
              </span>
            </li>
          </ul>
        </div>

        {/* Último atendimento */}
        <div className="space-y-1.5">
          <p className="text-muted-foreground/80 font-mono text-[0.55rem] tracking-[0.25em] uppercase">
            Último atendimento
          </p>
          <p
            className="text-muted-foreground text-sm"
            data-testid="ginte-pet-pet-profile-last-service"
          >
            12/01/2026 — Banho e tosa · Dr. Lucas
          </p>
        </div>
      </CardContent>

      <Separator />

      <CardFooter
        className="flex flex-wrap items-center gap-1.5 px-5 py-3"
        data-testid="ginte-pet-pet-profile-footer"
      >
        {(['Prontuário ativo', '4 vacinas', 'Sem alergias'] as const).map((badge) => (
          <span
            key={badge}
            className="border-border/60 text-muted-foreground/80 rounded border px-2 py-0.5 font-mono text-[0.55rem] tracking-[0.15em] uppercase"
          >
            {badge}
          </span>
        ))}
      </CardFooter>
    </Card>
  );
}

function PawGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" aria-hidden>
      <ellipse cx="12" cy="16" rx="4" ry="3.5" className="fill-primary" />
      <ellipse cx="6" cy="11" rx="2" ry="2.5" className="fill-primary" />
      <ellipse cx="18" cy="11" rx="2" ry="2.5" className="fill-primary" />
      <ellipse cx="9" cy="6" rx="1.8" ry="2.2" className="fill-primary" />
      <ellipse cx="15" cy="6" rx="1.8" ry="2.2" className="fill-primary" />
    </svg>
  );
}
