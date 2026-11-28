import { MapPin, Info, Layers } from 'lucide-react';
import { Section, SectionHeading, GlassCard, Badge } from '@/components/ui';
import { CEU_PHASES } from '@/data';

// Conceptual scatter points (not real geolocations)
const POINTS = [
  { x: 22, y: 30, size: 7 }, { x: 35, y: 22, size: 5 }, { x: 48, y: 35, size: 8 },
  { x: 62, y: 25, size: 6 }, { x: 72, y: 40, size: 7 }, { x: 28, y: 48, size: 5 },
  { x: 42, y: 55, size: 9 }, { x: 56, y: 48, size: 6 }, { x: 68, y: 58, size: 7 },
  { x: 32, y: 68, size: 6 }, { x: 48, y: 72, size: 8 }, { x: 62, y: 68, size: 5 },
  { x: 38, y: 40, size: 4 }, { x: 52, y: 62, size: 5 }, { x: 75, y: 32, size: 4 },
];

export function CEUs() {
  return (
    <Section id="ceus" className="border-t border-white/5">
      <SectionHeading
        eyebrow="Rede Territorial"
        title={
          <>
            Uma rede de <span className="gold-text">oportunidades</span> para o esporte
          </>
        }
        description="Os Centros Educacionais Unificados representam uma possibilidade estratégica de articulação territorial para iniciativas esportivas, educacionais, culturais e comunitárias."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Conceptual map */}
        <GlassCard className="relative overflow-hidden p-6 sm:p-8">
          <div className="mb-4 flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-semibold text-white">
              <Layers className="h-4 w-4 text-gold-400" /> Mapa conceitual · São Paulo
            </p>
            <Badge variant="blue">63 CEUs potenciais</Badge>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-navy-800 to-navy-950">
            <div className="absolute inset-0 bg-grid opacity-40" />
            {/* Stylized city silhouette */}
            <svg viewBox="0 0 100 75" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
              <path
                d="M10,55 Q20,40 30,48 T50,42 T70,46 T90,38 L92,55 L90,70 L10,70 Z"
                fill="rgba(31,78,168,0.12)"
                stroke="rgba(96,165,250,0.2)"
                strokeWidth="0.3"
              />
              <path
                d="M0,60 Q15,50 25,55 T45,50 T65,54 T85,48 T100,52 L100,75 L0,75 Z"
                fill="rgba(31,78,168,0.08)"
                stroke="rgba(96,165,250,0.15)"
                strokeWidth="0.3"
              />
            </svg>

            {/* Pulse points */}
            {POINTS.map((p, i) => (
              <div
                key={i}
                className="group absolute"
                style={{ left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%, -50%)' }}
              >
                <span className="absolute inset-0 -m-2 animate-pulse-ring rounded-full bg-gold-400/40" style={{ animationDelay: `${i * 0.4}s` }} />
                <span
                  className="relative block rounded-full bg-gradient-to-br from-gold-400 to-gold-500 shadow-[0_0_12px_rgba(212,167,60,0.6)] transition-transform duration-300 group-hover:scale-150"
                  style={{ width: `${p.size}px`, height: `${p.size}px` }}
                />
              </div>
            ))}

            <div className="absolute bottom-3 left-3 rounded-lg bg-navy-950/70 px-3 py-2 text-[10px] text-royal-200/70 backdrop-blur-sm">
              Mapa ilustrativo · pontos não representam unidades reais
            </div>
          </div>
        </GlassCard>

        {/* Phases */}
        <div className="space-y-4">
          {CEU_PHASES.map((phase, i) => (
            <GlassCard key={phase.phase} hover className="flex items-center gap-4 p-5">
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-royal-500/30 to-navy-800 font-display text-lg font-700 text-gold-300">
                {i + 1}
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-display text-base font-600 text-white">{phase.phase}</p>
                  <Badge variant={i === 2 ? 'gold' : 'blue'}>{phase.range}</Badge>
                </div>
                <p className="mt-1 text-sm text-royal-200/70">{phase.desc}</p>
                <p className="mt-1 text-xs text-gold-400">{phase.scenario}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-start gap-3 rounded-xl border border-gold-500/20 bg-gold-500/[0.04] p-5">
        <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-400" />
        <p className="text-sm leading-relaxed text-royal-200/80">
          A realização de atividades depende de autorização dos órgãos competentes, disponibilidade
          dos equipamentos e adequação às regras de utilização dos CEUs. A proposta não representa
          parceria formal já estabelecida com a Prefeitura.
        </p>
      </div>
    </Section>
  );
}
