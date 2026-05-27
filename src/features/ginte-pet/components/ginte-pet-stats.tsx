import { stats } from '@/features/ginte-pet/content/stats';

export function GintePetStats() {
  return (
    <section className="border-border/60 bg-card/30 border-y">
      <div className="container mx-auto px-4 py-16">
        <div className="divide-border/60 grid grid-cols-2 divide-x divide-y lg:grid-cols-4 lg:divide-y-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center gap-2 p-6 text-center"
            >
              <p className="text-foreground text-5xl font-semibold tabular-nums">{stat.value}</p>
              <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.2em] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
