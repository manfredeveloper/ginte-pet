import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { gintePetConfig } from '@/config/ginte-pet';

export function GintePetCta() {
  return (
    <section id="consulta" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="border-primary/30 bg-card/40 supports-backdrop-filter:bg-card/25 relative isolate mx-auto max-w-3xl overflow-hidden rounded-2xl border px-6 py-20 text-center backdrop-blur-sm md:px-12 md:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(ellipse 70% 90% at 50% 0%, color-mix(in oklch, var(--primary) 30%, transparent) 0%, transparent 70%)',
            }}
          />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 hidden bg-[url(/stars.png)] mask-[radial-gradient(ellipse_70%_70%_at_50%_30%,black_20%,transparent_80%)] bg-repeat opacity-60 dark:block"
          />

          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/2 -z-10 size-72 -translate-x-1/2 rounded-full blur-3xl"
            style={{ background: 'color-mix(in oklch, var(--primary) 40%, transparent)' }}
          />

          <div
            aria-hidden
            className="from-primary/50 pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r via-transparent to-transparent"
          />

          <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
            FALE COM UM ESPECIALISTA
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] md:text-5xl lg:text-6xl">
            Pronto pro pet shop
            <br />
            que cuida de tudo?
          </h2>
          <p className="text-muted-foreground mx-auto mt-6 max-w-xl text-base/relaxed">
            Conte pra gente como funciona o seu pet shop ou clínica veterinária. Montamos uma
            proposta sob medida com os módulos certos pro seu atendimento.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="shadow-[0_0_40px_-8px_color-mix(in_oklch,var(--primary)_55%,transparent)]"
            >
              <Link
                href={gintePetConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="ginte-pet-cta-whatsapp"
              >
                Falar no WhatsApp
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href={gintePetConfig.contactUrl} data-testid="ginte-pet-cta-contato">
                Formulário de contato
              </Link>
            </Button>
          </div>
          <p className="text-muted-foreground/70 mt-8 font-mono text-[0.65rem] tracking-[0.25em] uppercase">
            {gintePetConfig.phone} · {gintePetConfig.email}
          </p>
        </div>
      </div>
    </section>
  );
}
