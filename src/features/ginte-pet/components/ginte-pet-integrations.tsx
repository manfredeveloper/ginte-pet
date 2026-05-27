import { LogoMark } from '@/components/shared/logo';
import { Card } from '@/components/ui/card';
import {
  integrations,
  type GintePetIntegration,
  type GintePetIntegrationId,
} from '@/features/ginte-pet/content/integrations';

import { IntegrationGlyph } from './integration-glyph';

type Channel = GintePetIntegration;

const HUB_POS = { x: 50, y: 50 } as const;

const ORBIT_PULSE_DURATION_S = 3.5;
const ORBIT_PULSE_STAGGER_S = 0.6;

const ORBIT_POSITIONS: Record<GintePetIntegrationId, { x: number; y: number; curvature: number }> =
  {
    seupos: { x: 50, y: 12, curvature: 0 },
    'seupos-hub': { x: 7, y: 38, curvature: 8 },
    imendes: { x: 93, y: 38, curvature: -8 },
    whatsapp: { x: 22, y: 88, curvature: -6 },
    boleto: { x: 80, y: 88, curvature: 7 },
  };

function curvedPath(x: number, y: number, curvature: number) {
  const mx = (HUB_POS.x + x) / 2;
  const my = (HUB_POS.y + y) / 2;
  const dx = x - HUB_POS.x;
  const dy = y - HUB_POS.y;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const px = -dy / len;
  const py = dx / len;
  const cx = mx + px * curvature;
  const cy = my + py * curvature;
  return `M ${HUB_POS.x} ${HUB_POS.y} Q ${cx} ${cy} ${x} ${y}`;
}

export function GintePetIntegrations() {
  return (
    <section id="integracoes" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
            INTEGRAÇÕES
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            Conecte com tudo que pet shop e vet precisam
          </h2>
          <p className="text-muted-foreground text-base/relaxed">
            SEUPOS pra PDV mobile, CONNECT pra TEF embarcado, IMendes pra tributação automática,
            WhatsApp pra confirmar atendimento e Boleto bancário em um único sistema.
          </p>
        </div>

        <OrbitDiagram />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:hidden">
          {integrations.map((channel) => (
            <ChannelCard key={channel.id} channel={channel} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OrbitDiagram() {
  return (
    <div className="relative mx-auto mt-20 hidden aspect-square w-full max-w-3xl lg:block">
      <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" fill="none" aria-hidden>
        <circle
          cx={HUB_POS.x}
          cy={HUB_POS.y}
          r={20}
          className="stroke-primary/25"
          strokeWidth={0.18}
          strokeDasharray="0.6 1.2"
        />
        <circle
          cx={HUB_POS.x}
          cy={HUB_POS.y}
          r={32}
          className="stroke-primary/20"
          strokeWidth={0.18}
          strokeDasharray="0.6 1.2"
        />
        <circle
          cx={HUB_POS.x}
          cy={HUB_POS.y}
          r={45}
          className="stroke-primary/15"
          strokeWidth={0.18}
          strokeDasharray="0.6 1.2"
        />

        {integrations.map((channel) => {
          const pos = ORBIT_POSITIONS[channel.id];
          return (
            <path
              key={`line-${channel.id}`}
              d={curvedPath(pos.x, pos.y, pos.curvature)}
              fill="none"
              className="stroke-primary/45"
              strokeWidth={0.25}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}

        {integrations.map((channel, idx) => {
          const pos = ORBIT_POSITIONS[channel.id];
          return (
            <circle key={`pulse-${channel.id}`} r={0.7} className="fill-primary">
              <animateMotion
                dur={`${ORBIT_PULSE_DURATION_S + idx * ORBIT_PULSE_STAGGER_S}s`}
                repeatCount="indefinite"
                path={curvedPath(pos.x, pos.y, pos.curvature)}
              />
            </circle>
          );
        })}
      </svg>

      <div
        className="absolute top-1/2 left-1/2 -translate-1/2"
        style={{ left: `${HUB_POS.x}%`, top: `${HUB_POS.y}%` }}
      >
        <HubCard />
      </div>

      {integrations.map((channel) => {
        const pos = ORBIT_POSITIONS[channel.id];
        return (
          <div
            key={channel.id}
            className="absolute -translate-1/2"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          >
            <OrbitCard channel={channel} />
          </div>
        );
      })}
    </div>
  );
}

function HubCard() {
  return (
    <div className="relative flex flex-col items-center">
      <div className="relative size-36">
        <div
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(
              circle at 30% 28%,
              color-mix(in oklch, var(--primary) 25%, white) 0%,
              var(--primary) 38%,
              color-mix(in oklch, var(--primary) 60%, black) 80%,
              color-mix(in oklch, var(--primary) 35%, black) 100%
            )`,
            boxShadow:
              '0 0 80px color-mix(in oklch, var(--primary) 55%, transparent), 0 0 32px color-mix(in oklch, var(--primary) 30%, transparent), inset -18px -18px 44px color-mix(in oklch, black 40%, transparent), inset 18px 18px 36px color-mix(in oklch, white 14%, transparent)',
          }}
        />

        <div
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 28% 25%, color-mix(in oklch, white 30%, transparent) 0%, transparent 35%)',
            mixBlendMode: 'screen',
          }}
        />

        <div className="relative flex size-full items-center justify-center">
          <LogoMark
            size="lg"
            className="drop-shadow-[0_2px_8px_color-mix(in_oklch,black_40%,transparent)]"
          />
        </div>
      </div>

      <p className="text-foreground mt-4 font-mono text-xs tracking-[0.3em] uppercase">
        Ginte Pet
      </p>
    </div>
  );
}

function OrbitCard({ channel }: { channel: Channel }) {
  return (
    <div className="flex flex-col items-center">
      <Card className="bg-card border-border/80 relative flex size-24 items-center justify-center rounded-2xl p-0">
        <IntegrationGlyph id={channel.id} />
      </Card>
      <p className="text-foreground mt-3 text-center text-sm font-semibold">{channel.name}</p>
    </div>
  );
}

function ChannelCard({ channel }: { channel: Channel }) {
  return (
    <Card>
      <div className="flex flex-col items-center gap-4 p-6">
        <div className="border-primary/30 bg-primary/5 flex size-16 items-center justify-center rounded-xl border">
          <IntegrationGlyph id={channel.id} />
        </div>
        <div className="space-y-1 text-center">
          <p className="text-foreground text-sm font-semibold">{channel.name}</p>
          <p className="text-muted-foreground/80 font-mono text-[0.65rem] tracking-[0.15em] uppercase">
            {channel.description}
          </p>
        </div>
      </div>
    </Card>
  );
}
