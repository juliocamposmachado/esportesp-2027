import { CheckCircle2, ChevronRight, Gauge } from 'lucide-react';
import { Section, SectionHeading, GlassCard, Badge } from '@/components/ui';
import { OPERATIONAL_CHECKS, APPROVAL_FLOW } from '@/data';

export function Capacidade() {
  return (
    <Section id="capacidade" className="border-t border-white/5">
      <SectionHeading
        eyebrow="Capacidade Operacional"
        title={
          <>
            Crescimento condicionado à <span className="gold-text">capacidade real</span> de execução
          </>
        }
        description="Antes de iniciar cada projeto, condições mínimas são verificadas. A expansão ocorre de forma controlada e responsável."
      />

      {/* Checklist */}
      <div className="mt-14">
        <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
          <Gauge className="h-4 w-4 text-gold-400" /> Verificações antes de cada projeto
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OPERATIONAL_CHECKS.map((check) => (
            <div
              key={check}
              className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-all duration-300 hover:border-gold-500/30 hover:bg-gold-500/5"
            >
              <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-royal-300 transition-colors group-hover:text-gold-300" />
              <span className="text-sm text-royal-200/80">{check}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Approval flow */}
      <div className="mt-12">
        <GlassCard className="p-6 sm:p-8">
          <p className="mb-6 text-sm font-semibold text-white">Sequência de aprovação</p>

          {/* Desktop */}
          <div className="hidden flex-wrap items-center justify-center gap-2 sm:flex">
            {APPROVAL_FLOW.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-xl border border-royal-300/25 bg-royal-500/10 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-gold-500/40 hover:bg-gold-500/10 hover:text-gold-200">
                  {step}
                </span>
                {i < APPROVAL_FLOW.length - 1 && (
                  <ChevronRight className="h-4 w-4 text-royal-300/40" />
                )}
              </div>
            ))}
          </div>

          {/* Mobile */}
          <div className="flex flex-col items-center gap-1 sm:hidden">
            {APPROVAL_FLOW.map((step, i) => (
              <div key={step} className="flex flex-col items-center">
                <span className="w-full rounded-xl border border-royal-300/25 bg-royal-500/10 px-4 py-2.5 text-center text-sm font-semibold text-white">
                  {step}
                </span>
                {i < APPROVAL_FLOW.length - 1 && (
                  <ChevronRight className="my-0.5 h-4 w-4 rotate-90 text-royal-300/40" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <Badge variant="gold">Expansão responsável e gradual</Badge>
          </div>
        </GlassCard>
      </div>
    </Section>
  );
}
