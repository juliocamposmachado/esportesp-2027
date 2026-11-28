import { ShieldCheck, FileText, AlertTriangle } from 'lucide-react';
import { Section, SectionHeading, GlassCard, Badge } from '@/components/ui';
import { GOVERNANCE_PRINCIPLES, COST_CENTERS, DEMO_PANEL, formatBRL } from '@/data';

export function Governanca() {
  const totalPlanned = DEMO_PANEL.reduce((sum, d) => sum + d.planned, 0);
  const totalSpent = DEMO_PANEL.reduce((sum, d) => sum + d.spent, 0);
  const overallPct = Math.round((totalSpent / totalPlanned) * 100);

  return (
    <Section id="governanca" className="border-t border-white/5">
      <SectionHeading
        eyebrow="Governança e Transparência"
        title={
          <>
            Princípios de <span className="gold-text">gestão financeira</span>
          </>
        }
        description="Controle individualizado por projeto, identificação da origem dos recursos e prestação de contas aos patrocinadores. O fundo e os mecanismos de prestação de contas não estão formalmente constituídos."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Principles */}
        <GlassCard className="p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-gold-400" />
            <h3 className="font-display text-lg font-600 text-white">Princípios de gestão</h3>
          </div>
          <ul className="space-y-2.5">
            {GOVERNANCE_PRINCIPLES.map((p) => (
              <li key={p} className="flex items-start gap-2.5 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 text-sm text-royal-200/80">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold-400" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-white/5 pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold-400">
              Centros de custo
            </p>
            <div className="flex flex-wrap gap-2">
              {COST_CENTERS.map((c) => (
                <Badge key={c} variant="blue">{c}</Badge>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Demo panel */}
        <GlassCard className="p-6 sm:p-8">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gold-400" />
              <h3 className="font-display text-lg font-600 text-white">Painel demonstrativo</h3>
            </div>
            <Badge variant="gold">DEMONSTRAÇÃO</Badge>
          </div>

          {/* Overall */}
          <div className="mb-6 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
              <p className="text-[10px] uppercase tracking-wider text-royal-200/60">Planejado</p>
              <p className="mt-1 font-display text-lg font-700 text-white">{formatBRL(totalPlanned)}</p>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
              <p className="text-[10px] uppercase tracking-wider text-royal-200/60">Executado</p>
              <p className="mt-1 font-display text-lg font-700 text-royal-300">{formatBRL(totalSpent)}</p>
            </div>
            <div className="rounded-xl border border-gold-500/20 bg-gold-500/5 p-4">
              <p className="text-[10px] uppercase tracking-wider text-gold-400">Execução</p>
              <p className="mt-1 font-display text-lg font-700 text-gold-300">{overallPct}%</p>
            </div>
          </div>

          {/* Per-center rows */}
          <div className="space-y-3">
            {DEMO_PANEL.map((row) => (
              <div key={row.center}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-royal-200/80">{row.center}</span>
                  <span className="text-royal-200/60">
                    {formatBRL(row.spent)} / {formatBRL(row.planned)}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/5">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        row.progress >= 80
                          ? 'bg-gradient-to-r from-gold-500 to-gold-300'
                          : 'bg-gradient-to-r from-royal-500 to-royal-300'
                      }`}
                      style={{ width: `${row.progress}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-xs font-semibold text-white">
                    {row.progress}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-gold-500/20 bg-gold-500/[0.04] p-4">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-400" />
            <p className="text-xs leading-relaxed text-royal-200/70">
              Dados fictícios apresentados exclusivamente para demonstração do modelo de controle.
              Não representam execução real. O fundo e os mecanismos formais de prestação de contas
              ainda não estão constituídos.
            </p>
          </div>
        </GlassCard>
      </div>
    </Section>
  );
}
