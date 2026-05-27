import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/ui/cn';

const ATENDIMENTOS = [
  {
    id: 'Bidu · Cocker',
    badge: null,
    timer: 'banho · 09:30',
    total: 'R$ 80,00',
    accent: false,
  },
  {
    id: 'Mel · Golden',
    badge: 'Em tosa',
    timer: 'iniciada · 10:05',
    total: 'R$ 140,00',
    accent: true,
  },
  {
    id: 'Thor · SRD',
    badge: null,
    timer: 'vacina · 10:30',
    total: 'R$ 65,00',
    accent: false,
  },
  {
    id: 'Luna · Persa',
    badge: null,
    timer: 'consulta · 11:00',
    total: 'R$ 180,00',
    accent: false,
  },
] as const;

const TABS = ['Hoje', 'Todos', 'Banho/Tosa', 'Consulta', 'Internação'] as const;

export function ComandaCard() {
  return (
    <Card
      className="bg-card/85 supports-backdrop-filter:bg-card/65 relative gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-pet-comanda-card"
    >
      <CardHeader
        className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3"
        data-testid="ginte-pet-comanda-header"
      >
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Atendimentos do dia
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-5 p-5">
        <div className="flex flex-wrap items-center gap-2">
          {TABS.map((tab, idx) => {
            const active = idx === 0;
            return (
              <span
                key={tab}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.15em] uppercase',
                  active
                    ? 'bg-primary/15 text-primary border-primary/30'
                    : 'border-border/60 text-muted-foreground/80'
                )}
              >
                {active ? <span className="bg-primary size-1.5 rounded-full" /> : null}
                {tab}
              </span>
            );
          })}
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {ATENDIMENTOS.map((a) => (
            <li
              key={a.id}
              className={cn(
                'rounded-lg border p-3',
                a.accent ? 'border-primary/35 bg-primary/5' : 'border-border/60 bg-card/60'
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-foreground text-sm font-semibold">{a.id}</span>
                <span className="text-muted-foreground/60 size-1 rounded-full bg-current" />
              </div>
              {a.badge ? (
                <span className="bg-primary/15 text-primary border-primary/30 mt-2 inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[0.6rem] tracking-widest uppercase">
                  <span className="bg-primary size-1 animate-pulse rounded-full" />
                  {a.badge}
                </span>
              ) : null}
              <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[0.65rem] tracking-widest uppercase">
                <span className="text-muted-foreground/80">{a.timer}</span>
                <span className="text-foreground/90 font-semibold tracking-normal">{a.total}</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="border-border/60 text-muted-foreground/80 rounded-md border px-2 py-1 font-mono text-[0.6rem] tracking-[0.15em] uppercase">
                  Ficha
                </span>
                <span
                  className={cn(
                    'rounded-md px-2 py-1 font-mono text-[0.6rem] tracking-[0.15em] uppercase',
                    a.accent ? 'bg-primary text-white' : 'bg-foreground/85 text-background'
                  )}
                >
                  Finalizar
                </span>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>

      <Separator />

      <CardFooter className="text-muted-foreground/80 flex items-center justify-between px-5 py-3 font-mono text-[0.6rem] tracking-[0.2em] uppercase">
        <span>1 em tosa · 22 atendidos hoje</span>
        <span className="text-primary inline-flex items-center gap-1.5">
          <span className="bg-primary size-1.5 animate-pulse rounded-full" />
          plantão pet
        </span>
      </CardFooter>
    </Card>
  );
}
