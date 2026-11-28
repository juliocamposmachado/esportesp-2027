import { Building2, Landmark, FileText, LineChart, ChevronDown, Info } from 'lucide-react';
import { Section, SectionHeading, GlassCard, Badge } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';
import { FLOW_STEPS } from '@/data';

const STEPS = [
  { icon: Building2, text: 'Empresas e parceiros contribuem com patrocínios e apoios.' },
  { icon: Landmark, text: 'A EsporteSP organiza uma carteira de projetos com orçamento individualizado.' },
  { icon: FileText, text: 'Os recursos são destinados conforme contratos, aprovações e regras aplicáveis.' },
  { icon: LineChart, text: 'Os projetos são executados, monitorados e apresentados aos patrocinadores.' },
];

export function Fundo() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <Section id="fundo">
      <SectionHeading
        eyebrow="O Conceito"
        title={
          <>
            Fundo EsporteSP de <span className="gold-text">Desenvolvimento Esportivo</span> e Impacto Social
          </>
        }
        description="Uma estrutura permanente de planejamento, captação e destinação de recursos para apoiar projetos e eventos esportivos."
      />

      {/* Four-step explanation */}
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <GlassCard key={i} hover className="relative p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-500/15 text-royal-300">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-3xl font-700 text-white/10">{i + 1}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-royal-200/80">{step.text}</p>
            </GlassCard>
          );
        })}
      </div>

      {/* Flowchart */}
      <div ref={ref} className="mt-16">
        <GlassCard className="overflow-hidden p-6 sm:p-10">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="font-display text-lg font-600 text-white">Fluxo de funcionamento</h3>
            <Badge variant="blue">Proposta conceitual</Badge>
          </div>

          <div className={`flex flex-col items-center gap-1 ${visible ? 'animate-fade-in' : 'opacity-0'}`}>
            {FLOW_STEPS.map((step, i) => (
              <div key={step} className="flex w-full flex-col items-center">
                <div
                  className={`group relative w-full max-w-md rounded-xl border px-6 py-4 text-center transition-all duration-300 ${
                    i === FLOW_STEPS.length - 1
                      ? 'border-gold-500/40 bg-gold-500/10'
                      : 'border-royal-300/20 bg-royal-500/10 hover:border-royal-300/50 hover:bg-royal-500/15'
                  }`}
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  <span
                    className={`text-sm font-semibold sm:text-base ${
                      i === FLOW_STEPS.length - 1 ? 'text-gold-300' : 'text-white'
                    }`}
                  >
                    {step.toUpperCase()}
                  </span>
                </div>
                {i < FLOW_STEPS.length - 1 && (
                  <ChevronDown className="my-0.5 h-5 w-5 animate-flow text-royal-300/50" />
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Legal note */}
      <div className="mt-8 flex items-start gap-3 rounded-xl border border-gold-500/20 bg-gold-500/[0.04] p-5">
        <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-400" />
        <p className="text-sm leading-relaxed text-royal-200/80">
          <strong className="text-gold-300">Observação jurídica:</strong> A denominação "Fundo
          EsporteSP" é uma proposta conceitual. A constituição, administração e movimentação de um
          fundo formal dependem de validação jurídica e contábil, da natureza da entidade
          responsável e dos instrumentos de captação. Até essa validação, apresentar como{' '}
          <strong className="text-white">Programa EsporteSP de Fomento a Projetos Esportivos</strong>.
        </p>
      </div>
    </Section>
  );
}
