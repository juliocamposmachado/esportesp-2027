import { ArrowRight, ChartLine, MapPin, Trophy, Users } from 'lucide-react';
import { Button } from '@/components/ui';
import { HERO_INDICATORS } from '@/data';

const ICONS = [MapPin, ChartLine, Trophy, Users];

export function Hero() {
  return (
    <section id="topo" className="relative min-h-screen overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-navy-950" />
      <div className="absolute inset-0 bg-radial-navy" />
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-950/40 to-navy-950" />

      {/* Floating orbs */}
      <div className="absolute -left-32 top-32 h-96 w-96 rounded-full bg-royal-500/20 blur-[120px]" />
      <div className="absolute -right-24 top-64 h-80 w-80 rounded-full bg-gold-500/10 blur-[100px]" />
      <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-royal-600/15 blur-[120px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pt-32">
        <div className="animate-fade-up max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-gold-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
            </span>
            Fundo de Desenvolvimento Esportivo e Impacto Social
          </span>

          <h1 className="mt-6 font-display text-5xl font-800 leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            ESPORTESP
            <span className="gold-text"> 2027</span>
          </h1>

          <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-royal-200/90 sm:text-xl">
            Uma nova estrutura para desenvolver projetos esportivos, conectar patrocinadores e
            transformar oportunidades em impacto social.
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-royal-200/60">
            A EsporteSP propõe ampliar sua capacidade de realização por meio de uma carteira
            integrada de projetos esportivos e sociais, apoiada por planejamento financeiro,
            articulação institucional e parcerias empresariais.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#planejamento" variant="gold" size="lg">
              Conheça o planejamento 2027
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#projetos" variant="primary" size="lg">
              Conheça os projetos
            </Button>
            <Button href="#contato" variant="outline" size="lg">
              Seja um parceiro
            </Button>
          </div>
        </div>

        {/* Indicators */}
        <div className="mt-14 grid animate-fade-in gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4" style={{ animationDelay: '200ms' }}>
          {HERO_INDICATORS.map((ind, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={ind.label}
                className="glass group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:border-gold-500/40 hover:-translate-y-1"
              >
                <div className="absolute inset-0 -translate-y-full bg-gradient-to-b from-gold-500/10 to-transparent opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
                <div className="relative">
                  <Icon className="h-5 w-5 text-gold-400" />
                  <p className="mt-3 font-display text-2xl font-700 text-white">{ind.value}</p>
                  <p className="mt-1 text-xs leading-relaxed text-royal-200/70">{ind.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-royal-200/40">
          Os 63 CEUs são apresentados como rede potencial de articulação territorial, não como
          espaços já autorizados ou contratados.
        </p>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-royal-300/30 p-1.5">
          <span className="h-2 w-1 animate-flow rounded-full bg-gold-400" />
        </div>
      </div>
    </section>
  );
}
