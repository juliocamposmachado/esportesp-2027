import { Check, TrendingUp, MapPin, Target } from 'lucide-react';
import { Section, SectionHeading, GlassCard, Badge, Button } from '@/components/ui';
import { SCENARIOS, formatBRL } from '@/data';

export function Cenarios() {
  return (
    <Section id="cenarios" className="border-t border-white/5">
      <SectionHeading
        eyebrow="Planejamento Financeiro"
        title={
          <>
            Três cenários de <span className="gold-text">desenvolvimento</span>
          </>
        }
        description="Cada cenário representa um nível de captação, com distribuição orçamentária, entregas planejadas e abrangência territorial correspondentes."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {SCENARIOS.map((scenario, idx) => (
          <GlassCard
            key={scenario.id}
            hover
            className={`relative flex flex-col overflow-hidden p-6 sm:p-7 ${
              idx === 1 ? 'lg:-translate-y-4 lg:border-gold-500/30 lg:shadow-[0_30px_80px_-30px_rgba(212,167,60,0.4)]' : ''
            }`}
          >
            {idx === 1 && (
              <span className="absolute right-5 top-5 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-950">
                Recomendado
              </span>
            )}

            {/* Header */}
            <div className="mb-5">
              <div className="flex items-center gap-2">
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${scenario.accent} font-display text-sm font-700 text-navy-950`}>
                  {scenario.id}
                </span>
                <Badge variant={scenario.id === 'C' ? 'gold' : 'blue'}>{scenario.label}</Badge>
              </div>
              <p className="mt-4 font-display text-4xl font-800 tracking-tight text-white">
                {formatBRL(scenario.total)}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-royal-200/70">
                {scenario.objective}
              </p>
            </div>

            {/* Distribution */}
            <div className="mb-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold-400">
                Distribuição
              </p>
              <div className="space-y-2">
                {scenario.entries.map((entry) => {
                  const pct = (entry.value / scenario.total) * 100;
                  return (
                    <div key={entry.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="pr-2 text-royal-200/70">{entry.label}</span>
                        <span className="flex-shrink-0 font-semibold text-white">
                          {formatBRL(entry.value)}
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-royal-500 to-royal-300 transition-all duration-700"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CEUs + deliverables */}
            <div className="mt-auto space-y-4 border-t border-white/5 pt-5">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-gold-400" />
                <span className="text-royal-200/70">Abrangência:</span>
                <span className="font-semibold text-white">{scenario.ceus}</span>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-400">
                  <Target className="h-3.5 w-3.5" /> Entregas planejadas
                </p>
                <ul className="space-y-1.5">
                  {scenario.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs leading-relaxed text-royal-200/80">
                      <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-royal-300" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <Button href="#simulador" variant={scenario.id === 'C' ? 'gold' : 'outline'} size="md" className="w-full">
                <TrendingUp className="h-4 w-4" />
                Simular este cenário
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>

      <p className="mt-8 text-center text-xs leading-relaxed text-royal-200/50">
        Os valores são estimativas preliminares de planejamento. A execução dependerá de orçamento
        analítico, cotações, recursos efetivamente captados, equipe, parceiros e aprovações
        institucionais.
      </p>
    </Section>
  );
}
