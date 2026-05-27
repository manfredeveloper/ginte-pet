import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/ui/cn';

type StayStatus = 'aguardando' | 'hospedado' | 'check-out-hoje' | 'preparo';

type Stay = {
  petId: string;
  petName: string;
  breed: string;
  baia: string;
  checkin: string;
  checkout: string;
  tutor: string;
  obs?: string;
  status: StayStatus;
};

const STAYS: ReadonlyArray<Stay> = [
  {
    petId: 'PT-218',
    petName: 'Bidu',
    breed: 'Cocker',
    baia: 'B-04',
    checkin: '22/05',
    checkout: '28/05',
    tutor: 'Renata Costa',
    obs: 'Ração própria · medicação 12/12h',
    status: 'hospedado',
  },
  {
    petId: 'PT-221',
    petName: 'Mel',
    breed: 'Golden',
    baia: 'B-07',
    checkin: '24/05',
    checkout: '25/05',
    tutor: 'Felipe Andrade',
    obs: 'Banho na saída',
    status: 'check-out-hoje',
  },
  {
    petId: 'PT-225',
    petName: 'Tobias',
    breed: 'SRD',
    baia: '—',
    checkin: '25/05',
    checkout: '01/06',
    tutor: 'Patricia Lima',
    status: 'aguardando',
  },
  {
    petId: 'PT-227',
    petName: 'Nala',
    breed: 'Shih Tzu',
    baia: 'B-02',
    checkin: '23/05',
    checkout: '27/05',
    tutor: 'Bruna Souza',
    obs: 'Não tolera outros pets',
    status: 'hospedado',
  },
];

const STATUS_TONE: Record<StayStatus, string> = {
  aguardando: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  hospedado: 'bg-primary/15 text-primary border-primary/30',
  'check-out-hoje': 'bg-foreground/10 text-foreground/80 border-foreground/20',
  preparo: 'bg-muted text-muted-foreground border-border/60',
};

const STATUS_LABEL: Record<StayStatus, string> = {
  aguardando: 'aguardando check-in',
  hospedado: 'hospedado',
  'check-out-hoje': 'check-out hoje',
  preparo: 'preparo de saída',
};

const SUMMARY: ReadonlyArray<{ label: string; value: string; tone?: 'primary' }> = [
  { label: 'Hospedados', value: '12', tone: 'primary' },
  { label: 'Baias livres', value: '4' },
  { label: 'Check-out hoje', value: '3' },
  { label: 'Aguardando', value: '2' },
];

export function DeliveryBoardMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-pet-delivery-mock"
    >
      <CardHeader className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Hospedagem · check-in & check-out
        </span>
        <span className="ml-auto font-mono text-[0.65rem] tracking-[0.2em] text-white/70 uppercase">
          seg 25/05
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-4 p-4">
        <div className="grid grid-cols-4 gap-2">
          {SUMMARY.map((s) => (
            <div
              key={s.label}
              className="border-border/60 bg-card/60 space-y-0.5 rounded-md border p-2 text-center"
            >
              <p className="text-muted-foreground/70 font-mono text-[0.55rem] tracking-[0.15em] uppercase">
                {s.label}
              </p>
              <p
                className={cn(
                  'font-mono text-lg font-semibold tabular-nums',
                  s.tone === 'primary' ? 'text-primary' : 'text-foreground'
                )}
              >
                {s.value}
              </p>
            </div>
          ))}
        </div>

        <ul className="space-y-2">
          {STAYS.map((stay) => (
            <li
              key={stay.petId}
              className={cn(
                'border-border/60 bg-card/60 grid grid-cols-[auto_1fr_auto] items-start gap-3 rounded-md border p-2.5',
                stay.status === 'hospedado' && 'border-primary/30 bg-primary/5'
              )}
            >
              <div className="bg-primary/15 border-primary/30 flex size-9 shrink-0 items-center justify-center rounded-full border">
                <PawTinyGlyph />
              </div>
              <div className="min-w-0 space-y-0.5">
                <p className="text-foreground/90 truncate text-xs font-medium">
                  {stay.petName}{' '}
                  <span className="text-muted-foreground/70 font-normal">· {stay.breed}</span>{' '}
                  <span className="text-muted-foreground/50 font-mono text-[0.55rem] tracking-tight">
                    #{stay.petId}
                  </span>
                </p>
                <div className="text-muted-foreground/70 flex items-center gap-3 font-mono text-[0.6rem] tracking-tight">
                  <span>baia {stay.baia}</span>
                  <span className="tabular-nums">
                    {stay.checkin} → {stay.checkout}
                  </span>
                  <span className="truncate">· {stay.tutor}</span>
                </div>
                {stay.obs && (
                  <p className="text-muted-foreground/60 truncate text-[0.6rem]">⚠ {stay.obs}</p>
                )}
              </div>
              <span
                className={cn(
                  STATUS_TONE[stay.status],
                  'inline-flex shrink-0 items-center rounded border px-2 py-0.5 font-mono text-[0.55rem] tracking-[0.15em] uppercase'
                )}
              >
                {STATUS_LABEL[stay.status]}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function PawTinyGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <ellipse cx="12" cy="16" rx="4" ry="3.5" className="fill-primary" />
      <ellipse cx="6" cy="11" rx="2" ry="2.5" className="fill-primary" />
      <ellipse cx="18" cy="11" rx="2" ry="2.5" className="fill-primary" />
      <ellipse cx="9" cy="6" rx="1.8" ry="2.2" className="fill-primary" />
      <ellipse cx="15" cy="6" rx="1.8" ry="2.2" className="fill-primary" />
    </svg>
  );
}
