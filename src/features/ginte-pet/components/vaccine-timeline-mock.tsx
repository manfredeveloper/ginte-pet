import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/ui/cn';

type VaccineEntry = {
  date: string;
  name: string;
  status: 'applied' | 'scheduled' | 'upcoming';
};

const VACCINES: ReadonlyArray<VaccineEntry> = [
  { date: '15/01/2026', name: 'V10 (6ª dose)', status: 'applied' },
  { date: '18/11/2025', name: 'Antirrábica', status: 'applied' },
  { date: '30/01/2026', name: 'Giárdia', status: 'scheduled' },
  { date: '15/07/2026', name: 'V10 (7ª dose)', status: 'upcoming' },
] as const;

const STATUS_DOT: Record<VaccineEntry['status'], string> = {
  applied: 'bg-emerald-500',
  scheduled: 'bg-amber-500',
  upcoming: 'bg-muted-foreground/30',
};

const STATUS_LINE: Record<VaccineEntry['status'], string> = {
  applied: 'bg-emerald-500/30',
  scheduled: 'bg-amber-500/30',
  upcoming: 'bg-muted-foreground/15',
};

const STATUS_LABEL: Record<VaccineEntry['status'], string> = {
  applied: 'Aplicada',
  scheduled: 'Agendada',
  upcoming: 'Próxima',
};

const STATUS_BADGE: Record<VaccineEntry['status'], string> = {
  applied:
    'border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  scheduled:
    'border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-300',
  upcoming: 'border-border/60 bg-card/40 text-muted-foreground/60',
};

const NAME_COLOR: Record<VaccineEntry['status'], string> = {
  applied: 'text-foreground/90',
  scheduled: 'text-foreground/80',
  upcoming: 'text-muted-foreground/50',
};

export function VaccineTimelineMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 relative gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-pet-vaccine-timeline-mock"
    >
      <CardHeader className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Carteira de Vacinação
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="p-5">
        <ul className="relative space-y-0" data-testid="ginte-pet-vaccine-timeline-list">
          {VACCINES.map((vaccine, idx) => {
            const isLast = idx === VACCINES.length - 1;
            return (
              <li key={vaccine.name} className="relative flex gap-4">
                {/* Timeline vertical connector */}
                <div className="flex flex-col items-center">
                  <span
                    className={cn('mt-1.5 size-3 shrink-0 rounded-full', STATUS_DOT[vaccine.status])}
                    aria-hidden
                  />
                  {!isLast && (
                    <span
                      className={cn('mt-1 w-0.5 flex-1', STATUS_LINE[vaccine.status])}
                      style={{ minHeight: '2rem' }}
                      aria-hidden
                    />
                  )}
                </div>

                {/* Entry content */}
                <div
                  className={cn(
                    'flex flex-1 items-start justify-between gap-3 pb-5',
                    isLast && 'pb-0'
                  )}
                >
                  <div className="space-y-0.5">
                    <p className={cn('text-sm font-medium leading-tight', NAME_COLOR[vaccine.status])}>
                      {vaccine.name}
                    </p>
                    <p className="text-muted-foreground/60 font-mono text-[0.6rem] tracking-tight tabular-nums">
                      {vaccine.date}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'mt-0.5 shrink-0 rounded border px-1.5 py-0.5 font-mono text-[0.5rem] tracking-[0.15em] uppercase',
                      STATUS_BADGE[vaccine.status]
                    )}
                  >
                    {STATUS_LABEL[vaccine.status]}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>

      <Separator />

      <CardFooter className="text-muted-foreground/80 flex items-center justify-between px-5 py-3 font-mono text-[0.6rem] tracking-[0.2em] uppercase">
        <span>Thor · Golden Retriever</span>
        <span className="text-primary inline-flex items-center gap-1.5">
          <span className="bg-primary size-1.5 rounded-full" />
          Protocolo V10 completo
        </span>
      </CardFooter>
    </Card>
  );
}
