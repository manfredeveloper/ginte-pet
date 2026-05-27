import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const BARS = [38, 56, 78, 92, 85, 60, 50, 58, 72, 88, 70, 42] as const;

export function DashboardMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-pet-dashboard-mock"
    >
      <CardHeader className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Painel · Hoje
        </span>
        <span className="ml-auto font-mono text-[0.65rem] tracking-[0.2em] text-white/70 uppercase">
          tempo real
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-4 p-5">
        <div className="grid grid-cols-3 gap-3">
          <KpiCard label="Faturamento" value="R$ 5.840" trend="+14%" trendPositive />
          <KpiCard label="Atendimentos" value="22" trend="+9%" trendPositive />
          <KpiCard label="Ticket médio" value="R$ 265,00" trend="+6%" trendPositive />
        </div>

        <div className="border-border/60 grid gap-4 rounded-lg border p-4 md:grid-cols-[1.6fr_1fr]">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground/80 font-mono text-[0.6rem] tracking-[0.25em] uppercase">
                Atendimentos por hora
              </p>
              <p className="text-muted-foreground/60 font-mono text-[0.6rem] tracking-tight">
                08h às 20h
              </p>
            </div>
            <div className="flex h-28 items-end gap-1.5">
              {BARS.map((height, idx) => (
                <span
                  key={idx}
                  className={
                    idx === 3 ? 'bg-primary flex-1 rounded-sm' : 'bg-primary/35 flex-1 rounded-sm'
                  }
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="text-muted-foreground/60 flex justify-between font-mono text-[0.55rem] tabular-nums">
              <span>08</span>
              <span>11</span>
              <span>14</span>
              <span>17</span>
              <span>20</span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-muted-foreground/80 font-mono text-[0.6rem] tracking-[0.25em] uppercase">
              Mix de venda
            </p>
            <div className="flex items-center gap-3">
              <PieChart />
              <ul className="space-y-1.5 text-[0.65rem]">
                <li className="flex items-center gap-1.5">
                  <span className="bg-primary size-2 rounded-sm" />
                  <span className="text-muted-foreground">Serviços</span>
                  <span className="text-foreground/80 ml-auto font-mono tabular-nums">48%</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="bg-primary/65 size-2 rounded-sm" />
                  <span className="text-muted-foreground">Ração</span>
                  <span className="text-foreground/80 ml-auto font-mono tabular-nums">36%</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="bg-primary/35 size-2 rounded-sm" />
                  <span className="text-muted-foreground">Acessórios</span>
                  <span className="text-foreground/80 ml-auto font-mono tabular-nums">16%</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function KpiCard({
  label,
  value,
  trend,
  trendPositive,
}: {
  label: string;
  value: string;
  trend: string;
  trendPositive: boolean;
}) {
  return (
    <div className="border-border/60 bg-card/60 space-y-1 rounded-lg border p-3">
      <p className="text-muted-foreground/80 font-mono text-[0.6rem] tracking-[0.2em] uppercase">
        {label}
      </p>
      <p className="text-foreground text-base font-semibold tabular-nums">{value}</p>
      <p
        className={
          trendPositive
            ? 'text-primary font-mono text-[0.6rem] font-semibold tabular-nums'
            : 'text-muted-foreground font-mono text-[0.6rem] font-semibold tabular-nums'
        }
      >
        {trend}
      </p>
    </div>
  );
}

function PieChart() {
  const C = 100;
  return (
    <svg viewBox="0 0 36 36" className="size-20 -rotate-90" aria-hidden>
      <circle cx="18" cy="18" r="15.9" className="stroke-muted/40 fill-none" strokeWidth="4" />
      <circle
        cx="18"
        cy="18"
        r="15.9"
        className="stroke-primary fill-none"
        strokeWidth="4"
        strokeDasharray={`48 ${C - 48}`}
        strokeDashoffset="0"
      />
      <circle
        cx="18"
        cy="18"
        r="15.9"
        className="stroke-primary/65 fill-none"
        strokeWidth="4"
        strokeDasharray={`36 ${C - 36}`}
        strokeDashoffset="-48"
      />
      <circle
        cx="18"
        cy="18"
        r="15.9"
        className="stroke-primary/35 fill-none"
        strokeWidth="4"
        strokeDasharray={`16 ${C - 16}`}
        strokeDashoffset="-84"
      />
    </svg>
  );
}
