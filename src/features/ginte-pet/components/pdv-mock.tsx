import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/ui/cn';

type Vaccine = { name: string; date: string; status: 'em-dia' | 'proxima' | 'atrasada' };
type Service = { label: string; done: boolean; price?: string };

const VACCINES: ReadonlyArray<Vaccine> = [
  { name: 'V10', date: '14/05/2026', status: 'em-dia' },
  { name: 'Antirrábica', date: '02/07/2026', status: 'proxima' },
  { name: 'Giardia', date: '20/03/2026', status: 'atrasada' },
];

const SERVICES_TODAY: ReadonlyArray<Service> = [
  { label: 'Banho + tosa higiênica', done: true, price: 'R$ 110,00' },
  { label: 'Corte de unhas', done: true, price: 'R$ 18,00' },
  { label: 'Limpeza de ouvidos', done: false, price: 'R$ 25,00' },
  { label: 'Pacote ração 15kg', done: false, price: 'R$ 320,00' },
];

const VACCINE_TONE: Record<Vaccine['status'], string> = {
  'em-dia': 'bg-primary/15 text-primary border-primary/30',
  proxima: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  atrasada: 'bg-destructive/15 text-destructive border-destructive/30',
};

const VACCINE_LABEL: Record<Vaccine['status'], string> = {
  'em-dia': 'em dia',
  proxima: 'próxima',
  atrasada: 'atrasada',
};

export function PdvMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 relative gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-pet-pdv-mock"
    >
      <CardHeader className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Ficha do pet · #PT-218
        </span>
        <span className="ml-auto font-mono text-[0.65rem] tracking-[0.2em] text-white/70 uppercase">
          em atendimento
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-4 p-5">
        <div className="border-border/60 bg-background/40 flex items-center gap-3 rounded-md border p-3">
          <div className="bg-primary/15 border-primary/30 flex size-12 shrink-0 items-center justify-center rounded-full border">
            <PawSmallGlyph />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-foreground/90 truncate text-sm font-semibold">
              Bidu · Cocker Spaniel · 4 anos
            </p>
            <p className="text-muted-foreground/70 font-mono text-[0.65rem] tracking-tight">
              Tutor: Renata Costa · 9,4 kg · alergia a frango
            </p>
          </div>
          <span className="border-primary/30 bg-primary/10 text-primary inline-flex shrink-0 items-center rounded border px-2 py-1 font-mono text-[0.55rem] tracking-[0.15em] uppercase">
            Macho · M
          </span>
        </div>

        <div>
          <p className="text-muted-foreground/80 font-mono text-[0.55rem] tracking-[0.25em] uppercase">
            Carteira de vacinação
          </p>
          <ul className="mt-1.5 space-y-1.5">
            {VACCINES.map((v) => (
              <li
                key={v.name}
                className="border-border/60 bg-card/40 flex items-center justify-between gap-2 rounded-md border px-3 py-1.5 text-[0.7rem]"
              >
                <span className="text-foreground/90 font-medium">{v.name}</span>
                <span className="text-muted-foreground/60 font-mono text-[0.6rem] tracking-tight tabular-nums">
                  {v.date}
                </span>
                <span
                  className={cn(
                    VACCINE_TONE[v.status],
                    'rounded border px-1.5 py-0.5 font-mono text-[0.5rem] tracking-[0.15em] uppercase'
                  )}
                >
                  {VACCINE_LABEL[v.status]}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-muted-foreground/80 font-mono text-[0.55rem] tracking-[0.25em] uppercase">
            Atendimento de hoje
          </p>
          <ul className="mt-1.5 space-y-1">
            {SERVICES_TODAY.map((s) => (
              <li
                key={s.label}
                className={cn(
                  'flex items-center justify-between gap-2 rounded-md border px-3 py-1.5 text-[0.7rem]',
                  s.done ? 'border-primary/30 bg-primary/5' : 'border-border/60 bg-card/40'
                )}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      'flex size-4 items-center justify-center rounded-full border',
                      s.done
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-muted-foreground/40 bg-background'
                    )}
                  >
                    {s.done && <CheckGlyph />}
                  </span>
                  <span className={cn('text-foreground/90', s.done && 'line-through opacity-70')}>
                    {s.label}
                  </span>
                </div>
                {s.price && (
                  <span className="text-muted-foreground/70 font-mono text-[0.6rem] tabular-nums">
                    {s.price}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-border/60 bg-background/40 flex items-center justify-between rounded-md border p-3">
          <div>
            <p className="text-muted-foreground/80 font-mono text-[0.55rem] tracking-[0.25em] uppercase">
              Total da visita
            </p>
            <p className="text-foreground text-base font-semibold tabular-nums">R$ 473,00</p>
          </div>
          <div className="bg-primary text-primary-foreground inline-flex items-center justify-center rounded-md px-3 py-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase">
            Encerrar visita
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function PawSmallGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
      <ellipse cx="12" cy="16" rx="4" ry="3.5" className="fill-primary" />
      <ellipse cx="6" cy="11" rx="2" ry="2.5" className="fill-primary" />
      <ellipse cx="18" cy="11" rx="2" ry="2.5" className="fill-primary" />
      <ellipse cx="9" cy="6" rx="1.8" ry="2.2" className="fill-primary" />
      <ellipse cx="15" cy="6" rx="1.8" ry="2.2" className="fill-primary" />
    </svg>
  );
}

function CheckGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
      <path
        d="M 2 6 L 5 9 L 10 3"
        className="fill-none stroke-current"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
