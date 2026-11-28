import { useMemo, useState } from 'react';
import { BarChart3, PieChart, TrendingUp, MapPin, Check, GitCompare } from 'lucide-react';
import { Section, SectionHeading, GlassCard, Badge } from '@/components/ui';
import { SCENARIOS, formatBRL } from '@/data';

const DONUT_COLORS = [
  '#2563eb', '#3b82f6', '#60a5fa', '#93c5fd',
  '#d4a73c', '#e3c261', '#f0d88a', '#1f4ea8',
];

export function Simulador() {
  const [activeId, setActiveId] = useState<'A' | 'B' | 'C'>('B');
  const scenario = useMemo(
    () => SCENARIOS.find((s) => s.id === activeId)!,
    [activeId],
  );

  // Donut chart geometry
  const radius = 70;
  const stroke = 28;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const segments = scenario.entries.map((e, i) => {
    const fraction = e.value / scenario.total;
    const dash = fraction * circumference;
    const seg = {
      color: DONUT_COLORS[i % DONUT_COLORS.length],
      dash,
      gap: circumference - dash,
      offset: -offset,
      label: e.label,
      value: e.value,
      pct: fraction * 100,
    };
    offset += dash;
    return seg;
  });

  return (
    <Section id="simulador" className="border-t border-white/5 bg-navy-900/40">
      <SectionHeading
        eyebrow="Simulador Financeiro Interativo"
        title={
          <>
            Compare os <span className="gold-text">cenários</span> em tempo real
          </>
        }
        description="Selecione um valor de captação e veja automaticamente a distribuição, as etapas planejadas, a abrangência territorial e as entregas previstas."
      />

      {/* Scenario selector */}
      <div className="mx-auto mt-10 flex max-w-xl flex-col gap-2 sm:flex-row sm:gap-3">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveId(s.id)}
            className={`flex-1 rounded-xl border px-4 py-3 text-center transition-all duration-300 ${
              activeId === s.id
                ? 'border-gold-500/50 bg-gold-500/10 shadow-[0_8px_30px_-12px_rgba(212,167,60,0.5)]'
                : 'border-white/10 bg-white/[0.02] hover:border-royal-300/30 hover:bg-white/5'
            }`}
          >
            <span className={`block text-xs font-semibold uppercase tracking-wider ${activeId === s.id ? 'text-gold-300' : 'text-royal-200/60'}`}>
              Cenário {s.id}
            </span>
            <span className={`mt-1 block font-display text-lg font-700 ${activeId === s.id ? 'text-white' : 'text-royal-200/80'}`}>
              {s.total >= 1000000 ? 'R$ 1 milhão' : formatBRL(s.total)}
            </span>
            <span className="mt-0.5 block text-[10px] text-royal-200/50">{s.label}</span>
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Left: bar chart + breakdown */}
        <GlassCard className="p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                Cenário {scenario.id} · {scenario.label}
              </p>
              <p className="mt-1 font-display text-3xl font-800 text-white">
                {formatBRL(scenario.total)}
              </p>
            </div>
            <Badge variant="blue" className="self-start">
              <BarChart3 className="h-3.5 w-3.5" /> Distribuição
            </Badge>
          </div>

          {/* Horizontal bars */}
          <div className="space-y-3">
            {scenario.entries.map((entry, i) => {
              const pct = (entry.value / scenario.total) * 100;
              return (
                <div key={entry.label} className="group">
                  <div className="flex items-center justify-between text-xs">
                    <span className="pr-2 text-royal-200/70">{entry.label}</span>
                    <span className="flex-shrink-0 font-semibold text-white">
                      {formatBRL(entry.value)} · {pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: DONUT_COLORS[i % DONUT_COLORS.length],
                        transitionDelay: `${i * 60}ms`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Right: donut + summary */}
        <div className="space-y-6">
          <GlassCard className="flex flex-col items-center p-6 sm:p-8">
            <div className="mb-4 flex w-full items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                <PieChart className="mr-1.5 inline h-3.5 w-3.5" /> Proporção
              </p>
              <Badge variant="gold">{formatBRL(scenario.total)}</Badge>
            </div>

            <div className="relative">
              <svg viewBox="0 0 200 200" className="h-48 w-48 -rotate-90">
                <circle
                  cx="100" cy="100" r={radius}
                  fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke}
                />
                {segments.map((seg, i) => (
                  <circle
                    key={i}
                    cx="100" cy="100" r={radius}
                    fill="none" stroke={seg.color} strokeWidth={stroke}
                    strokeDasharray={`${seg.dash} ${seg.gap}`}
                    strokeDashoffset={seg.offset}
                    style={{ transition: 'stroke-dasharray 0.6s ease, stroke-dashoffset 0.6s ease' }}
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-800 text-white">
                  {scenario.id === 'C' ? 'R$ 1M' : formatBRL(scenario.total)}
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-wider text-royal-200/60">
                  Total
                </span>
              </div>
            </div>

            <div className="mt-5 grid w-full grid-cols-2 gap-2 text-xs">
              {segments.slice(0, 6).map((seg, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 flex-shrink-0 rounded-sm" style={{ backgroundColor: seg.color }} />
                  <span className="truncate text-royal-200/60">{seg.label}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Summary stats */}
          <div className="grid grid-cols-2 gap-4">
            <GlassCard className="p-5">
              <MapPin className="h-5 w-5 text-gold-400" />
              <p className="mt-3 text-xs uppercase tracking-wider text-royal-200/60">Abrangência</p>
              <p className="mt-1 font-display text-lg font-700 text-white">{scenario.ceus}</p>
            </GlassCard>
            <GlassCard className="p-5">
              <TrendingUp className="h-5 w-5 text-gold-400" />
              <p className="mt-3 text-xs uppercase tracking-wider text-royal-200/60">Linhas</p>
              <p className="mt-1 font-display text-lg font-700 text-white">{scenario.entries.length}</p>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* Deliverables */}
      <GlassCard className="mt-6 p-6 sm:p-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gold-400">
          Entregas previstas — Cenário {scenario.id}
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {scenario.deliverables.map((d) => (
            <div key={d} className="flex items-start gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5">
              <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-royal-300" />
              <span className="text-sm text-royal-200/80">{d}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Comparison strip */}
      <div className="mt-8">
        <p className="mb-4 flex items-center justify-center gap-2 text-sm font-medium text-royal-200/70">
          <GitCompare className="h-4 w-4 text-gold-400" /> Comparação lado a lado
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveId(s.id)}
              className={`rounded-xl border p-4 text-left transition-all ${
                activeId === s.id
                  ? 'border-gold-500/40 bg-gold-500/5'
                  : 'border-white/10 bg-white/[0.02] hover:border-royal-300/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-400">Cenário {s.id}</span>
                <span className="text-[10px] text-royal-200/50">{s.ceus}</span>
              </div>
              <p className="mt-1 font-display text-xl font-700 text-white">
                {s.total >= 1000000 ? 'R$ 1 milhão' : formatBRL(s.total)}
              </p>
              <p className="mt-1 text-xs text-royal-200/60">{s.label}</p>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-xs leading-relaxed text-royal-200/50">
        Os valores são estimativas preliminares de planejamento. A execução dependerá de orçamento
        analítico, cotações, recursos efetivamente captados, equipe, parceiros e aprovações
        institucionais.
      </p>
    </Section>
  );
}
